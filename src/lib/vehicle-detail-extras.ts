import type {
  BodyType,
  Vehicle,
  VehicleDimensions,
  VehicleTechnical,
} from "@/types/vehicle";

export type SpecRow = { label: string; value: string };
export type SpecGroup = { title: string; rows: SpecRow[]; footnote?: string };

const BODY_DEFAULTS: Record<
  BodyType,
  Omit<VehicleDimensions, "internal"> & {
    internal?: VehicleDimensions["internal"];
  }
> = {
  suv: {
    lengthMm: 4650,
    widthMm: 1865,
    heightMm: 1650,
    wheelbaseM: 2.72,
    turningCircleM: { min: 10.9, max: 11.0 },
    doors: 5,
    internal: { headroomMm: 1015, legroomMm: 1055, bootVolumeL: 520 },
  },
  sedan: {
    lengthMm: 4900,
    widthMm: 1860,
    heightMm: 1460,
    wheelbaseM: 2.92,
    turningCircleM: { min: 11.0, max: 11.4 },
    doors: 4,
    internal: { headroomMm: 980, legroomMm: 1080, bootVolumeL: 450 },
  },
  hatchback: {
    lengthMm: 4350,
    widthMm: 1810,
    heightMm: 1570,
    wheelbaseM: 2.65,
    turningCircleM: { min: 10.2, max: 10.6 },
    doors: 5,
    internal: { headroomMm: 1005, legroomMm: 1020, bootVolumeL: 380 },
  },
  coupe: {
    lengthMm: 4750,
    widthMm: 1880,
    heightMm: 1420,
    wheelbaseM: 2.88,
    turningCircleM: { min: 11.2, max: 11.6 },
    doors: 4,
    internal: { headroomMm: 940, legroomMm: 980, bootVolumeL: 410 },
  },
  pickup: {
    lengthMm: 5280,
    widthMm: 1920,
    heightMm: 1830,
    wheelbaseM: 3.12,
    turningCircleM: { min: 12.4, max: 12.8 },
    doors: 4,
    internal: { headroomMm: 1020, legroomMm: 1040, bootVolumeL: 680 },
  },
};

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Slight per-model variation when dimensions are not in catalog data */
function jitter(mm: number, slug: string, spread = 80): number {
  const h = hashSlug(slug);
  const delta = (h % spread) - spread / 2;
  return Math.round(mm + delta);
}

export function resolveVehicleDimensions(vehicle: Vehicle): {
  data: VehicleDimensions;
  estimated: boolean;
} {
  if (vehicle.dimensions) {
    return { data: vehicle.dimensions, estimated: false };
  }

  const base = BODY_DEFAULTS[vehicle.specs.bodyType];
  const h = hashSlug(vehicle.slug);

  return {
    estimated: true,
    data: {
      lengthMm: jitter(base.lengthMm, vehicle.slug, 120),
      widthMm: jitter(base.widthMm, vehicle.slug, 40),
      heightMm: jitter(base.heightMm, vehicle.slug, 50),
      wheelbaseM: Math.round((base.wheelbaseM + (h % 7) * 0.01) * 100) / 100,
      turningCircleM: base.turningCircleM,
      doors: base.doors,
      internal: base.internal,
    },
  };
}

export function resolveVehicleTechnical(vehicle: Vehicle): VehicleTechnical {
  const { specs } = vehicle;
  const t = vehicle.technical ?? {};
  const h = hashSlug(vehicle.slug);

  return {
    motorType: t.motorType ?? "Permanent magnet synchronous (electric)",
    maxTorqueNm: t.maxTorqueNm ?? Math.round(specs.powerKw * 4.2 + (h % 40)),
    acceleration0to100Sec:
      t.acceleration0to100Sec ??
      Math.round((7.2 + (h % 35) / 10) * 10) / 10,
    topSpeedKmh: t.topSpeedKmh ?? 160 + (h % 25),
    dcChargingKw: t.dcChargingKw ?? Math.min(250, 80 + (h % 120)),
    acChargingKw: t.acChargingKw ?? 7 + (h % 4) * 3,
  };
}

export function formatMm(mm: number): string {
  return `${mm.toLocaleString("en-US")} mm`;
}

export function formatMeters(m: number): string {
  return `${m.toFixed(2)} m`;
}

export function formatTurningCircle(circle: { min: number; max: number }): string {
  if (circle.min === circle.max) return `${circle.min.toFixed(1)} m`;
  return `${circle.min.toFixed(1)} – ${circle.max.toFixed(1)} m`;
}
