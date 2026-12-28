// Example offers shown until the app is connected to the live RealityScanner feed. They are not real adverts.

export type HouseVerdict = "much_cheaper" | "cheaper" | "average" | "pricier" | "much_pricier";

// Same wording as the web scanner's ČSÚ comparison.
export const HOUSE_VERDICT_LABEL: Record<HouseVerdict, string> = {
  much_cheaper: "Výrazně levnější",
  cheaper: "Levnější",
  average: "V průměru",
  pricier: "Dražší",
  much_pricier: "Výrazně dražší",
};

export type SampleListing = {
  id: string;
  kind: "byty" | "domy";
  title: string;
  locality: string;
  portal: string;
  price: number;
  areaM2: number;
  /** Flats only: estimated monthly rent and how many comparable rentals it comes from. */
  rentEstimate?: number;
  rentSamples?: number;
  /** Houses only: verbal comparison with ČSÚ realised prices. */
  verdict?: HouseVerdict;
};

export const sampleListings: SampleListing[] = [
  { id: "b1", kind: "byty", title: "Byt 2+kk, 48 m²", locality: "Ostrava-Poruba", portal: "Sreality", price: 2890000, areaM2: 48, rentEstimate: 12500, rentSamples: 23 },
  { id: "b2", kind: "byty", title: "Byt 1+1, 36 m²", locality: "Ústí nad Labem, Klíše", portal: "Bezrealitky", price: 1650000, areaM2: 36, rentEstimate: 8900, rentSamples: 4 },
  { id: "b3", kind: "byty", title: "Byt 3+1, 72 m²", locality: "Olomouc, Nová Ulice", portal: "Sreality", price: 5200000, areaM2: 72, rentEstimate: 19000, rentSamples: 17 },
  { id: "b4", kind: "byty", title: "Byt 2+1, 55 m²", locality: "Plzeň, Slovany", portal: "Bazoš", price: 4350000, areaM2: 55, rentEstimate: 15500, rentSamples: 31 },
  { id: "b5", kind: "byty", title: "Byt 2+kk, 54 m²", locality: "Brno-Židenice", portal: "iDnes Reality", price: 6490000, areaM2: 54, rentEstimate: 19500, rentSamples: 42 },
  { id: "b6", kind: "byty", title: "Byt 1+kk, 31 m²", locality: "Praha 9, Vysočany", portal: "Sreality", price: 5150000, areaM2: 31, rentEstimate: 17000, rentSamples: 58 },
  { id: "d1", kind: "domy", title: "Rodinný dům 4+1, 128 m²", locality: "Kolín, Sendražice", portal: "Sreality", price: 5900000, areaM2: 128, verdict: "cheaper" },
  { id: "d2", kind: "domy", title: "Rodinný dům 5+kk, 164 m²", locality: "Zlín, Malenovice", portal: "RealityMix", price: 8750000, areaM2: 164, verdict: "average" },
  { id: "d3", kind: "domy", title: "Rodinný dům 3+1, 92 m²", locality: "Děčín, Boletice", portal: "Bazoš", price: 2950000, areaM2: 92, verdict: "much_cheaper" },
  { id: "d4", kind: "domy", title: "Rodinný dům 6+1, 210 m²", locality: "Říčany u Prahy", portal: "Sreality", price: 16900000, areaM2: 210, verdict: "pricier" },
];
