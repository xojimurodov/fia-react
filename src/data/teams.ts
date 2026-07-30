import type { Lang } from "../i18n/translations";

export interface Team {
  id: string;
  name: string;
  full: string;
  primary: string;
  secondary: string;
  power: string;
  founded: number;
  base: Record<Lang, string>;
}

export const TEAMS: Team[] = [
  {
    id: "mclaren",
    name: "McLaren",
    full: "McLaren Formula 1 Team",
    primary: "#FF8000",
    secondary: "#0B0B0F",
    power: "Mercedes",
    founded: 1966,
    base: { ru: "Уокинг, Великобритания", uz: "Uoking, Buyuk Britaniya", en: "Woking, United Kingdom" },
  },
  {
    id: "ferrari",
    name: "Ferrari",
    full: "Scuderia Ferrari",
    primary: "#E8002D",
    secondary: "#FFF200",
    power: "Ferrari",
    founded: 1950,
    base: { ru: "Маранелло, Италия", uz: "Maranello, Italiya", en: "Maranello, Italy" },
  },
  {
    id: "redbull",
    name: "Red Bull Racing",
    full: "Oracle Red Bull Racing",
    primary: "#3671C6",
    secondary: "#FFC906",
    power: "Red Bull Ford",
    founded: 2005,
    base: { ru: "Милтон-Кинс, Великобритания", uz: "Milton-Keyns, Buyuk Britaniya", en: "Milton Keynes, United Kingdom" },
  },
  {
    id: "mercedes",
    name: "Mercedes",
    full: "Mercedes-AMG Petronas F1 Team",
    primary: "#27F4D2",
    secondary: "#0B0B0F",
    power: "Mercedes",
    founded: 1954,
    base: { ru: "Брэкли, Великобритания", uz: "Brekli, Buyuk Britaniya", en: "Brackley, United Kingdom" },
  },
  {
    id: "aston",
    name: "Aston Martin",
    full: "Aston Martin Aramco F1 Team",
    primary: "#229971",
    secondary: "#CEDC00",
    power: "Honda",
    founded: 2021,
    base: { ru: "Сильверстоун, Великобритания", uz: "Silverstoun, Buyuk Britaniya", en: "Silverstone, United Kingdom" },
  },
  {
    id: "alpine",
    name: "Alpine",
    full: "BWT Alpine F1 Team",
    primary: "#0090FF",
    secondary: "#FF1E90",
    power: "Mercedes",
    founded: 2021,
    base: { ru: "Энстон, Великобритания", uz: "Enston, Buyuk Britaniya", en: "Enstone, United Kingdom" },
  },
  {
    id: "williams",
    name: "Williams",
    full: "Atlassian Williams Racing",
    primary: "#64C4FF",
    secondary: "#041E42",
    power: "Mercedes",
    founded: 1977,
    base: { ru: "Гроув, Великобритания", uz: "Grouv, Buyuk Britaniya", en: "Grove, United Kingdom" },
  },
  {
    id: "rb",
    name: "Racing Bulls",
    full: "Visa Cash App Racing Bulls",
    primary: "#6C98FF",
    secondary: "#1E1E3F",
    power: "Red Bull Ford",
    founded: 2020,
    base: { ru: "Фаэнца, Италия", uz: "Faenza, Italiya", en: "Faenza, Italy" },
  },
  {
    id: "audi",
    name: "Audi",
    full: "Audi F1 Team",
    primary: "#D1001F",
    secondary: "#0B0B0F",
    power: "Audi",
    founded: 2026,
    base: { ru: "Хинвиль, Швейцария", uz: "Xinvil, Shveytsariya", en: "Hinwil, Switzerland" },
  },
  {
    id: "haas",
    name: "Haas",
    full: "MoneyGram Haas F1 Team",
    primary: "#B6BABD",
    secondary: "#E10600",
    power: "Ferrari",
    founded: 2016,
    base: { ru: "Кэннаполис, США", uz: "Kannapolis, AQSH", en: "Kannapolis, United States" },
  },
  {
    id: "cadillac",
    name: "Cadillac",
    full: "Cadillac Formula 1 Team",
    primary: "#FFC72C",
    secondary: "#002F5F",
    power: "Ferrari",
    founded: 2026,
    base: { ru: "Фишерс, США", uz: "Fishers, AQSH", en: "Fishers, United States" },
  },
];

export const getTeam = (id: string) => TEAMS.find((t) => t.id === id)!;
