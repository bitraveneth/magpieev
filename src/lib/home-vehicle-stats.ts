/** Display-only engagement stats for home product cards */
export type VehicleEngagement = {
  views: number;
  inquiries: number;
};

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function getVehicleEngagement(slug: string): VehicleEngagement {
  const h = hashSlug(slug);
  return {
    views: 1400 + (h % 7600),
    inquiries: 210 + (h % 990),
  };
}

export function formatEngagementCount(n: number): string {
  if (n >= 1000) {
    const k = n / 1000;
    return k >= 10 ? `${Math.round(k)}k` : `${k.toFixed(1).replace(/\.0$/, "")}k`;
  }
  return n.toLocaleString("en-US");
}
