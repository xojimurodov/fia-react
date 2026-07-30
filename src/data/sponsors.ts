export interface Sponsor {
  name: string;
  category: string;
}

// Real, publicly known partner categories in F1 — presented as text badges only
// (no logo artwork is reproduced, to respect each brand's trademarks).
export const SPONSORS: Sponsor[] = [
  { name: "Rolex", category: "Official Timepiece" },
  { name: "Pirelli", category: "Official Tyre Supplier" },
  { name: "DHL", category: "Official Logistics Partner" },
  { name: "Heineken", category: "Official Beer Partner" },
  { name: "AWS", category: "Official Cloud & AI Partner" },
  { name: "Louis Vuitton", category: "Official Trophy Trunk" },
  { name: "Qatar Airways", category: "Official Airline Partner" },
  { name: "Tommy Hilfiger", category: "Official Fashion Partner" },
  { name: "Crypto.com", category: "Official Partner" },
  { name: "Aramco", category: "Official Energy Partner" },
  { name: "Lenovo", category: "Official Technology Partner" },
  { name: "MSC Cruises", category: "Official Cruise Line Partner" },
];
