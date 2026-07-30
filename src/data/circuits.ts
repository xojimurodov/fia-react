import type { Lang } from "../i18n/translations";

export interface Circuit {
  id: string;
  name: string;
  country: Record<Lang, string>;
  city: Record<Lang, string>;
  length: string;
  corners: number;
  firstHeld: number;
  x: number; // position on the stylised map, percentage
  y: number;
  path: string; // simplified track silhouette (2D minimap)
}

export const CIRCUITS: Circuit[] = [
  {
    id: "monaco", name: "Circuit de Monaco",
    country: { ru: "Монако", uz: "Monako", en: "Monaco" },
    city: { ru: "Монте-Карло", uz: "Monte-Karlo", en: "Monte Carlo" },
    length: "3.34 км", corners: 19, firstHeld: 1950, x: 51, y: 37,
    path: "M20,60 C15,45 30,30 55,30 C70,30 75,20 65,12 C55,4 75,2 85,15 C92,24 85,35 95,40 C105,45 100,58 85,60 C70,62 60,55 45,58 C32,60 25,68 20,60 Z",
  },
  {
    id: "silverstone", name: "Silverstone Circuit",
    country: { ru: "Великобритания", uz: "Buyuk Britaniya", en: "United Kingdom" },
    city: { ru: "Сильверстоун", uz: "Silverstoun", en: "Silverstone" },
    length: "5.89 км", corners: 18, firstHeld: 1950, x: 47, y: 30,
    path: "M10,50 Q10,30 35,28 Q55,26 60,10 Q64,0 78,8 Q92,16 85,30 Q80,40 92,45 Q104,50 92,62 Q80,72 60,66 Q45,62 35,68 Q15,74 10,50 Z",
  },
  {
    id: "monza", name: "Autodromo Nazionale Monza",
    country: { ru: "Италия", uz: "Italiya", en: "Italy" },
    city: { ru: "Монца", uz: "Monsa", en: "Monza" },
    length: "5.79 км", corners: 11, firstHeld: 1950, x: 51, y: 32,
    path: "M15,45 L85,45 Q100,45 100,30 Q100,18 88,18 L60,18 Q52,18 52,10 Q52,4 44,4 L20,4 Q10,4 10,15 L10,32 Q10,45 15,45 Z",
  },
  {
    id: "spa", name: "Circuit de Spa-Francorchamps",
    country: { ru: "Бельгия", uz: "Belgiya", en: "Belgium" },
    city: { ru: "Спа", uz: "Spa", en: "Spa" },
    length: "7.00 км", corners: 19, firstHeld: 1950, x: 49, y: 29,
    path: "M20,70 Q10,50 25,35 Q35,25 30,12 Q26,2 40,4 Q55,6 58,20 Q60,30 75,28 Q92,26 95,42 Q98,58 80,62 Q65,65 58,55 Q50,45 38,52 Q28,58 20,70 Z",
  },
  {
    id: "suzuka", name: "Suzuka International Racing Course",
    country: { ru: "Япония", uz: "Yaponiya", en: "Japan" },
    city: { ru: "Судзука", uz: "Suzuka", en: "Suzuka" },
    length: "5.81 км", corners: 18, firstHeld: 1987, x: 83, y: 38,
    path: "M15,20 Q40,10 55,25 Q65,35 50,42 Q38,47 45,58 Q52,68 35,72 Q15,76 12,58 Q10,42 22,38 Q30,35 22,28 Q16,24 15,20 Z",
  },
  {
    id: "interlagos", name: "Autódromo José Carlos Pace",
    country: { ru: "Бразилия", uz: "Braziliya", en: "Brazil" },
    city: { ru: "Сан-Паулу", uz: "San-Paulu", en: "São Paulo" },
    length: "4.31 км", corners: 15, firstHeld: 1973, x: 32, y: 68,
    path: "M20,55 Q10,40 25,28 Q38,18 52,26 Q64,33 58,46 Q52,58 65,62 Q78,66 68,78 Q56,88 40,80 Q28,74 20,55 Z",
  },
  {
    id: "melbourne", name: "Albert Park Circuit",
    country: { ru: "Австралия", uz: "Avstraliya", en: "Australia" },
    city: { ru: "Мельбурн", uz: "Melburn", en: "Melbourne" },
    length: "5.28 км", corners: 14, firstHeld: 1996, x: 90, y: 78,
    path: "M15,40 Q10,25 30,20 Q52,15 62,28 Q70,38 58,45 Q48,50 55,60 Q62,70 45,75 Q28,80 20,65 Q13,52 15,40 Z",
  },
  {
    id: "cota", name: "Circuit of the Americas",
    country: { ru: "США", uz: "AQSH", en: "United States" },
    city: { ru: "Остин", uz: "Ostin", en: "Austin" },
    length: "5.51 км", corners: 20, firstHeld: 2012, x: 18, y: 42,
    path: "M12,15 Q30,8 34,22 Q37,32 26,34 Q18,36 24,45 Q30,54 44,50 Q60,45 62,60 Q64,74 46,76 Q26,78 20,62 Q15,48 10,40 Q6,28 12,15 Z",
  },
  {
    id: "bahrain", name: "Bahrain International Circuit",
    country: { ru: "Бахрейн", uz: "Bahrayn", en: "Bahrain" },
    city: { ru: "Сахир", uz: "Sahir", en: "Sakhir" },
    length: "5.41 км", corners: 15, firstHeld: 2004, x: 60, y: 46,
    path: "M15,50 Q10,35 28,30 Q44,26 48,14 Q52,4 65,10 Q78,16 72,28 Q68,36 80,40 Q92,44 84,56 Q76,68 60,62 Q46,57 36,65 Q22,73 15,50 Z",
  },
  {
    id: "singapore", name: "Marina Bay Street Circuit",
    country: { ru: "Сингапур", uz: "Singapur", en: "Singapore" },
    city: { ru: "Сингапур", uz: "Singapur", en: "Singapore" },
    length: "4.94 км", corners: 19, firstHeld: 2008, x: 78, y: 55,
    path: "M18,45 Q12,30 30,25 Q46,21 50,32 Q53,42 65,38 Q78,34 82,48 Q86,62 70,66 Q56,70 52,58 Q48,48 36,54 Q24,60 18,45 Z",
  },
  {
    id: "vegas", name: "Las Vegas Strip Circuit",
    country: { ru: "США", uz: "AQSH", en: "United States" },
    city: { ru: "Лас-Вегас", uz: "Las-Vegas", en: "Las Vegas" },
    length: "6.20 км", corners: 17, firstHeld: 2023, x: 15, y: 38,
    path: "M10,30 L90,30 Q98,30 98,40 L98,45 Q98,52 88,52 L20,52 Q10,52 10,44 Z",
  },
];
