/**
 * Indicative household shifting bands (GST extra), kept identical to the household-shifting
 * service page so every location page quotes the same numbers.
 */
type Band = { max: number; label: string; bhk1: [number, number]; bhk2: [number, number]; bhk3: [number, number] };

const BANDS: Band[] = [
  { max: 60, label: "Within Delhi NCR", bhk1: [4000, 8500], bhk2: [6000, 12000], bhk3: [8000, 16000] },
  { max: 500, label: "Up to 500 km", bhk1: [10000, 20000], bhk2: [14000, 30000], bhk3: [20000, 40000] },
  { max: 999, label: "500–1000 km", bhk1: [14000, 26000], bhk2: [19500, 40000], bhk3: [27500, 55000] },
  { max: Infinity, label: "1000+ km", bhk1: [18000, 32000], bhk2: [25000, 50000], bhk3: [35000, 70000] },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const range = ([a, b]: [number, number]) => `${inr(a)} – ${inr(b)}`;

export function bandFor(km: number) {
  return BANDS.find((b) => km <= b.max)!;
}

export const localBand = BANDS[0];
