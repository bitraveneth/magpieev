export type Availability = "in_stock" | "pre_order" | "sold_out";

export type BodyType = "sedan" | "suv" | "hatchback" | "coupe" | "pickup";

export type Drivetrain = "fwd" | "rwd" | "awd";

export type LocalizedString = Record<string, string>;

export interface VehicleContact {
  whatsapp: string;
  phone?: string;
  email?: string;
  messageTemplate?: string;
}

export interface VehicleColorOption {
  exterior: string;
  interior: string;
  guidePriceRmb?: number;
  fcaPriceRmb?: number;
  priceUsd?: number;
}

export interface VehicleSpecs {
  rangeKm: number;
  batteryKwh: number;
  powerKw: number;
  drivetrain: Drivetrain;
  seats: number;
  year: number;
  bodyType: BodyType;
}

/** External / internal measurements (OEM-style spec sheets) */
export interface VehicleDimensions {
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  wheelbaseM: number;
  turningCircleM?: { min: number; max: number };
  doors: number;
  /** Optional cabin measurements */
  internal?: {
    headroomMm?: number;
    legroomMm?: number;
    bootVolumeL?: number;
  };
}

export interface VehicleTechnical {
  motorType?: string;
  maxTorqueNm?: number;
  acceleration0to100Sec?: number;
  topSpeedKmh?: number;
  dcChargingKw?: number;
  acChargingKw?: number;
}

export interface VehiclePrice {
  amount: number;
  currency: string;
  displayNote?: string;
}

export interface Vehicle {
  slug: string;
  brandSlug: string;
  featured?: boolean;
  name: LocalizedString;
  description: LocalizedString;
  images: string[];
  specs: VehicleSpecs;
  price: VehiclePrice;
  availability: Availability;
  contact: VehicleContact;
  /** Trim / configuration from price list */
  modelCode?: string;
  series?: string;
  colors?: VehicleColorOption[];
  options?: string[];
  vin?: string;
  source?: string;
  /** When set, shown on detail page; otherwise typical values are estimated from body style */
  dimensions?: VehicleDimensions;
  technical?: VehicleTechnical;
}

export interface Brand {
  slug: string;
  name: LocalizedString;
  country: string;
  logoInitials: string;
  description: LocalizedString;
}
