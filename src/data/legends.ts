import type { Lang } from "../i18n/translations";

export interface Legend {
  id: string;
  name: string;
  flag: string;
  nationality: Record<Lang, string>;
  years: string;
  color: string;
  lastTeam: string;
  titles: number;
  titleYears: number[];
  bio: Record<Lang, string>;
}

export const LEGENDS: Legend[] = [
  {
    id: "schumacher", name: "Михаэль Шумахер", flag: "🇩🇪",
    nationality: { ru: "Германия", uz: "Germaniya", en: "Germany" },
    years: "1991–2012", color: "#E8002D", lastTeam: "Ferrari / Mercedes",
    titles: 7, titleYears: [1994, 1995, 2000, 2001, 2002, 2003, 2004],
    bio: {
      ru: "Семикратный чемпион мира, доминировавший на Ferrari в начале 2000-х и выигравший пять титулов подряд — рекорд, повторённый лишь спустя годы.",
      uz: "Yetti karra jahon chempioni, 2000-yillar boshida Ferrari bilan hukmronlik qilgan va ketma-ket besh unvonni qo‘lga kiritgan — bu rekord faqat yillar o‘tib takrorlangan.",
      en: "A seven-time World Champion who dominated with Ferrari in the early 2000s, winning five consecutive titles — a record only matched years later.",
    },
  },
  {
    id: "fangio", name: "Хуан Мануэль Фанхио", flag: "🇦🇷",
    nationality: { ru: "Аргентина", uz: "Argentina", en: "Argentina" },
    years: "1950–1958", color: "#7C878E", lastTeam: "Maserati",
    titles: 5, titleYears: [1951, 1954, 1955, 1956, 1957],
    bio: {
      ru: "Один из основателей эпохи Формулы 1, выигравший пять титулов за семь лет, выступая за четыре разных команды.",
      uz: "Formula 1 davrining asoschilaridan biri, yetti yil ichida to‘rt xil jamoa uchun chiqib, besh unvonni qo‘lga kiritgan.",
      en: "One of the founding legends of Formula 1, who won five titles in seven years while driving for four different teams.",
    },
  },
  {
    id: "prost", name: "Ален Прост", flag: "🇫🇷",
    nationality: { ru: "Франция", uz: "Fransiya", en: "France" },
    years: "1980–1993", color: "#0090FF", lastTeam: "Williams",
    titles: 4, titleYears: [1985, 1986, 1989, 1993],
    bio: {
      ru: "Прозванный «Профессором» за расчётливый стиль пилотажа, участвовал в одном из самых знаменитых соперничеств спорта — с Айртоном Сенной.",
      uz: "Hisob-kitobli haydash uslubi uchun «Professor» laqabini olgan, sport tarixidagi eng mashhur raqobatlardan biri — Ayrton Senna bilan bo‘lgan kurashda qatnashgan.",
      en: "Nicknamed 'The Professor' for his calculated driving style, he was one half of one of the sport's most famous rivalries, against Ayrton Senna.",
    },
  },
  {
    id: "vettel", name: "Себастьян Феттель", flag: "🇩🇪",
    nationality: { ru: "Германия", uz: "Germaniya", en: "Germany" },
    years: "2007–2022", color: "#3671C6", lastTeam: "Aston Martin",
    titles: 4, titleYears: [2010, 2011, 2012, 2013],
    bio: {
      ru: "Выиграл четыре титула подряд с Red Bull Racing в начале 2010-х, став самым молодым четырёхкратным чемпионом в истории.",
      uz: "2010-yillar boshida Red Bull Racing bilan ketma-ket to‘rt unvonni qo‘lga kiritib, tarixdagi eng yosh to‘rt karra chempion bo‘lgan.",
      en: "Won four consecutive titles with Red Bull Racing in the early 2010s, becoming the youngest four-time champion in history.",
    },
  },
  {
    id: "senna", name: "Айртон Сенна", flag: "🇧🇷",
    nationality: { ru: "Бразилия", uz: "Braziliya", en: "Brazil" },
    years: "1984–1994", color: "#FFD100", lastTeam: "Williams",
    titles: 3, titleYears: [1988, 1990, 1991],
    bio: {
      ru: "Один из самых почитаемых пилотов в истории спорта, известный феноменальной скоростью в дождь и тремя титулами с McLaren.",
      uz: "Sport tarixidagi eng hurmatga sazovor pilotlardan biri, yomg‘irda ajoyib tezligi va McLaren bilan uchta unvoni bilan mashhur.",
      en: "One of the most revered drivers in the sport's history, renowned for phenomenal wet-weather speed and three titles with McLaren.",
    },
  },
  {
    id: "lauda", name: "Ники Лауда", flag: "🇦🇹",
    nationality: { ru: "Австрия", uz: "Avstriya", en: "Austria" },
    years: "1971–1985", color: "#E8002D", lastTeam: "McLaren",
    titles: 3, titleYears: [1975, 1977, 1984],
    bio: {
      ru: "Вернулся в кабину через считанные недели после тяжелейшей аварии и пожара 1976 года и выиграл третий титул уже с McLaren в 1984-м.",
      uz: "1976-yilgi og‘ir avariya va yong‘indan atigi bir necha hafta o‘tib kabinaga qaytgan va 1984-yilda McLaren bilan uchinchi unvonini qo‘lga kiritgan.",
      en: "Returned to the cockpit just weeks after a horrific crash and fire in 1976, and won a third title with McLaren in 1984.",
    },
  },
  {
    id: "piquet", name: "Нельсон Пике", flag: "🇧🇷",
    nationality: { ru: "Бразилия", uz: "Braziliya", en: "Brazil" },
    years: "1978–1991", color: "#041E42", lastTeam: "Williams",
    titles: 3, titleYears: [1981, 1983, 1987],
    bio: {
      ru: "Трёхкратный чемпион мира, выигрывавший титулы с двумя разными командами, Brabham и Williams, в 1980-х годах.",
      uz: "1980-yillarda ikki xil jamoa — Brabham va Williams — bilan unvon qo‘lga kiritgan uch karra jahon chempioni.",
      en: "A three-time World Champion who won titles with two different teams, Brabham and Williams, through the 1980s.",
    },
  },
  {
    id: "stewart", name: "Джеки Стюарт", flag: "🇬🇧",
    nationality: { ru: "Великобритания", uz: "Buyuk Britaniya", en: "United Kingdom" },
    years: "1965–1973", color: "#041E42", lastTeam: "Tyrrell",
    titles: 3, titleYears: [1969, 1971, 1973],
    bio: {
      ru: "Трёхкратный чемпион мира и один из главных борцов за безопасность в моторспорте, чьи инициативы изменили облик Формулы 1.",
      uz: "Uch karra jahon chempioni va avtosportda xavfsizlik uchun kurashning asosiy namoyandalaridan biri, uning tashabbuslari Formula 1 qiyofasini o‘zgartirgan.",
      en: "A three-time World Champion and one of motorsport's leading safety campaigners, whose efforts reshaped the face of Formula 1.",
    },
  },
];
