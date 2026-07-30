import type { Lang } from "../i18n/translations";

export type CountryCode =
  | "gb" | "au" | "mc" | "nl" | "fr" | "it" | "es" | "ca"
  | "ar" | "th" | "nz" | "de" | "br" | "mx" | "fi";

export const FLAGS: Record<CountryCode, string> = {
  gb: "🇬🇧", au: "🇦🇺", mc: "🇲🇨", nl: "🇳🇱", fr: "🇫🇷", it: "🇮🇹",
  es: "🇪🇸", ca: "🇨🇦", ar: "🇦🇷", th: "🇹🇭", nz: "🇳🇿", de: "🇩🇪",
  br: "🇧🇷", mx: "🇲🇽", fi: "🇫🇮",
};

export const COUNTRY_NAMES: Record<Lang, Record<CountryCode, string>> = {
  ru: { gb: "Великобритания", au: "Австралия", mc: "Монако", nl: "Нидерланды", fr: "Франция", it: "Италия", es: "Испания", ca: "Канада", ar: "Аргентина", th: "Таиланд", nz: "Новая Зеландия", de: "Германия", br: "Бразилия", mx: "Мексика", fi: "Финляндия" },
  uz: { gb: "Buyuk Britaniya", au: "Avstraliya", mc: "Monako", nl: "Niderlandiya", fr: "Fransiya", it: "Italiya", es: "Ispaniya", ca: "Kanada", ar: "Argentina", th: "Tailand", nz: "Yangi Zelandiya", de: "Germaniya", br: "Braziliya", mx: "Meksika", fi: "Finlyandiya" },
  en: { gb: "Great Britain", au: "Australia", mc: "Monaco", nl: "Netherlands", fr: "France", it: "Italy", es: "Spain", ca: "Canada", ar: "Argentina", th: "Thailand", nz: "New Zealand", de: "Germany", br: "Brazil", mx: "Mexico", fi: "Finland" },
};

export interface Driver {
  id: string;
  name: string;
  number: string;
  teamId: string;
  nationality: CountryCode;
  born: { year: number; place: Record<Lang, string> };
  titles: number;
  titleYears: number[];
  bio: Record<Lang, string>;
}

export const DRIVERS: Driver[] = [
  {
    id: "norris", name: "Ландо Норрис", number: "1", teamId: "mclaren", nationality: "gb",
    born: { year: 1999, place: { ru: "Бристоль, Англия", uz: "Bristol, Angliya", en: "Bristol, England" } },
    titles: 1, titleYears: [2025],
    bio: {
      ru: "Сел за руль картинга в семь лет и прошёл всю юниорскую лестницу McLaren. Дебютировал в Формуле 1 в 2019 году и в 2025-м, на седьмой сезон, впервые стал чемпионом мира.",
      uz: "Yetti yoshida kartingga o‘tirgan va McLaren yosh haydovchilar dasturining barcha bosqichlarini bosib o‘tgan. 2019-yilda Formula 1 ga debyut qilgan va 2025-yilda birinchi marta jahon chempioni bo‘lgan.",
      en: "Started karting at seven and rose through McLaren's junior programme. He made his F1 debut in 2019 and, in his seventh season, became World Champion for the first time in 2025.",
    },
  },
  {
    id: "piastri", name: "Оскар Пиастри", number: "81", teamId: "mclaren", nationality: "au",
    born: { year: 2001, place: { ru: "Мельбурн, Австралия", uz: "Melburn, Avstraliya", en: "Melbourne, Australia" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Выиграл титулы Формулы 3 и Формулы 2 в свои дебютные сезоны в этих сериях — редкое достижение. В Формуле 1 дебютировал в 2023 году с McLaren и уже одержал несколько гран-при побед.",
      uz: "Formula 3 va Formula 2 chempionatlarida debyut mavsumidayoq g‘olib chiqqan — bu juda kam uchraydigan natija. 2023-yilda McLaren bilan Formula 1 ga debyut qilgan va bir nechta Grand Prix g‘alabalarini qo‘lga kiritgan.",
      en: "Won both the Formula 3 and Formula 2 titles in his rookie seasons in each series — a rare feat. He debuted in F1 with McLaren in 2023 and has already claimed several Grand Prix victories.",
    },
  },
  {
    id: "hamilton", name: "Льюис Хэмилтон", number: "44", teamId: "ferrari", nationality: "gb",
    born: { year: 1985, place: { ru: "Стивенидж, Англия", uz: "Stivenij, Angliya", en: "Stevenage, England" } },
    titles: 7, titleYears: [2008, 2014, 2015, 2017, 2018, 2019, 2020],
    bio: {
      ru: "Начал с картинга в шесть лет и в десять лично познакомился с боссом McLaren Роном Деннисом, который позже привёл его в юниорскую программу команды. Дебютировал в Ф1 в 2007 году, стал семикратным чемпионом мира и в 2025-м перешёл в Ferrari.",
      uz: "Olti yoshida kartingni boshlagan va o‘n yoshida McLaren rahbari Ron Dennis bilan shaxsan tanishgan, u keyinchalik uni jamoaning yosh haydovchilar dasturiga qabul qilgan. 2007-yilda Formula 1 ga debyut qilib, yetti karra jahon chempioni bo‘lgan va 2025-yilda Ferrariga o‘tgan.",
      en: "Began karting at six and, at ten, met McLaren boss Ron Dennis in person, who later brought him into the team's junior programme. He debuted in F1 in 2007, became a seven-time World Champion, and joined Ferrari in 2025.",
    },
  },
  {
    id: "leclerc", name: "Шарль Леклер", number: "16", teamId: "ferrari", nationality: "mc",
    born: { year: 1997, place: { ru: "Монако", uz: "Monako", en: "Monaco" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Рос в Монако по соседству с трассой Гран-при и с детства увлекался картингом под опекой семьи Бьянки. Выиграл титулы GP3 и Формулы 2, дебютировал в Ф1 в 2018-м и с 2019 года выступает за Ferrari.",
      uz: "Monakoda, Grand Prix trekiga yaqin joyda o‘sgan va bolaligidan Bianchi oilasi homiyligida kartingga qiziqqan. GP3 va Formula 2 chempionatlarida g‘olib bo‘lgan, 2018-yilda Formula 1 ga debyut qilgan va 2019-yildan Ferrari uchun chiqadi.",
      en: "Grew up in Monaco next to the Grand Prix circuit and took up karting as a child under the mentorship of the Bianchi family. He won the GP3 and Formula 2 titles, debuted in F1 in 2018, and has raced for Ferrari since 2019.",
    },
  },
  {
    id: "verstappen", name: "Макс Ферстаппен", number: "33", teamId: "redbull", nationality: "nl",
    born: { year: 1997, place: { ru: "Хасселт, Бельгия", uz: "Xasselt, Belgiya", en: "Hasselt, Belgium" } },
    titles: 4, titleYears: [2021, 2022, 2023, 2024],
    bio: {
      ru: "Сын пилота Формулы 1 Йоса Ферстаппена, начал картинг в четыре года. Дебютировал в Ф1 в 2015-м самым молодым пилотом в истории и выиграл четыре чемпионских титула подряд с 2021 по 2024 год.",
      uz: "Formula 1 pilotasi Jos Verstappenning o‘g‘li, to‘rt yoshida kartingni boshlagan. 2015-yilda tarixdagi eng yosh pilot sifatida Formula 1 ga debyut qilgan va 2021–2024 yillarda ketma-ket to‘rt marta chempion bo‘lgan.",
      en: "Son of former F1 driver Jos Verstappen, he started karting at four. He debuted in F1 in 2015 as the youngest driver in history and won four consecutive titles from 2021 to 2024.",
    },
  },
  {
    id: "hadjar", name: "Исак Хаджар", number: "6", teamId: "redbull", nationality: "fr",
    born: { year: 2004, place: { ru: "Париж, Франция", uz: "Parij, Fransiya", en: "Paris, France" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Прошёл юниорскую программу Red Bull через Формулу 3 и Формулу 2. Дебютировал в Ф1 в 2025 году в Racing Bulls и в 2026-м поднялся в основную команду Red Bull Racing.",
      uz: "Red Bull yosh haydovchilar dasturini Formula 3 va Formula 2 orqali bosib o‘tgan. 2025-yilda Racing Bulls tarkibida Formula 1 ga debyut qilgan va 2026-yilda Red Bull Racing asosiy tarkibiga ko‘tarilgan.",
      en: "Came through Red Bull's junior programme via Formula 3 and Formula 2. He debuted in F1 with Racing Bulls in 2025 and stepped up to the main Red Bull Racing team for 2026.",
    },
  },
  {
    id: "russell", name: "Джордж Расселл", number: "63", teamId: "mercedes", nationality: "gb",
    born: { year: 1998, place: { ru: "Кингс-Линн, Англия", uz: "Kings-Linn, Angliya", en: "King's Lynn, England" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Выиграл титулы GP3 и Формулы 2 в дебютных сезонах серий. Дебютировал в Ф1 в 2019-м с Williams, с 2022 года выступает за Mercedes и одержал первую гран-при победу в 2024-м.",
      uz: "GP3 va Formula 2 chempionatlarida debyut mavsumida g‘olib chiqqan. 2019-yilda Williams bilan Formula 1 ga debyut qilgan, 2022-yildan Mercedes uchun chiqadi va 2024-yilda birinchi Grand Prix g‘alabasini qo‘lga kiritgan.",
      en: "Won the GP3 and Formula 2 titles in his debut seasons in each series. He debuted in F1 with Williams in 2019, has driven for Mercedes since 2022, and claimed his first Grand Prix win in 2024.",
    },
  },
  {
    id: "antonelli", name: "Кими Антонелли", number: "12", teamId: "mercedes", nationality: "it",
    born: { year: 2006, place: { ru: "Болонья, Италия", uz: "Boloniya, Italiya", en: "Bologna, Italy" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Один из самых юных и ожидаемых талантов из молодёжной программы Mercedes, быстро прошедший карты и Формулу 2. Дебютировал в Ф1 в 2025 году, заняв место Льюиса Хэмилтона в составе Mercedes.",
      uz: "Mercedes yosh haydovchilar dasturining eng yosh va istiqbolli iste'dodlaridan biri, karting va Formula 2 ni tezda bosib o‘tgan. 2025-yilda Mercedes tarkibida Lyuis Xemilton o‘rniga Formula 1 ga debyut qilgan.",
      en: "One of the youngest and most hyped talents from the Mercedes junior programme, quickly progressing through karting and Formula 2. He made his F1 debut in 2025, taking Lewis Hamilton's seat at Mercedes.",
    },
  },
  {
    id: "alonso", name: "Фернандо Алонсо", number: "14", teamId: "aston", nationality: "es",
    born: { year: 1981, place: { ru: "Овьедо, Испания", uz: "Ovedo, Ispaniya", en: "Oviedo, Spain" } },
    titles: 2, titleYears: [2005, 2006],
    bio: {
      ru: "Впервые сел в картинг, собранный отцом, в три года. Дебютировал в Ф1 в 2001-м, выиграл два чемпионских титула с Renault в 2005–2006 годах и остаётся одним из самых опытных пилотов грид, выступая с 2023 года за Aston Martin.",
      uz: "Otasi yasagan kartingga uch yoshida birinchi marta o‘tirgan. 2001-yilda Formula 1 ga debyut qilgan, 2005–2006 yillarda Renault bilan ikki marta chempion bo‘lgan va 2023-yildan Aston Martin uchun chiqib, gridning eng tajribali pilotlaridan biri bo‘lib qolmoqda.",
      en: "First sat in a go-kart built by his father at age three. He debuted in F1 in 2001, won two titles with Renault in 2005–2006, and remains one of the grid's most experienced drivers, racing for Aston Martin since 2023.",
    },
  },
  {
    id: "stroll", name: "Лэнс Стролл", number: "18", teamId: "aston", nationality: "ca",
    born: { year: 1998, place: { ru: "Монреаль, Канада", uz: "Monreal, Kanada", en: "Montreal, Canada" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Начал гонки на картингах в детстве и стал чемпионом Европейской Формулы 3 в 2016 году. Дебютировал в Ф1 в 2017-м с Williams и с 2019 года выступает за команду, которой сегодня владеет его отец, Aston Martin.",
      uz: "Bolaligida kartingda musobaqalasha boshlagan va 2016-yilda Yevropa Formula 3 chempioni bo‘lgan. 2017-yilda Williams bilan Formula 1 ga debyut qilgan va 2019-yildan otasi egalik qiluvchi Aston Martin jamoasi uchun chiqadi.",
      en: "Started karting as a child and became European Formula 3 champion in 2016. He debuted in F1 with Williams in 2017 and has driven for Aston Martin — the team now owned by his father — since 2019.",
    },
  },
  {
    id: "gasly", name: "Пьер Гасли", number: "10", teamId: "alpine", nationality: "fr",
    born: { year: 1996, place: { ru: "Руан, Франция", uz: "Ruan, Fransiya", en: "Rouen, France" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Прошёл юниорскую лестницу Red Bull и выиграл титул GP2 в 2016 году. Дебютировал в Ф1 в 2017-м, одержал победу на Гран-при Италии 2020 года и с 2023-го выступает за Alpine.",
      uz: "Red Bull yosh haydovchilar zinapoyasini bosib o‘tgan va 2016-yilda GP2 chempioni bo‘lgan. 2017-yilda Formula 1 ga debyut qilgan, 2020-yilgi Italiya Grand Prisida g‘alaba qozongan va 2023-yildan Alpine uchun chiqadi.",
      en: "Came through the Red Bull junior ladder and won the GP2 title in 2016. He debuted in F1 in 2017, won the 2020 Italian Grand Prix, and has driven for Alpine since 2023.",
    },
  },
  {
    id: "colapinto", name: "Франко Колапинто", number: "43", teamId: "alpine", nationality: "ar",
    born: { year: 2003, place: { ru: "Пилар, Аргентина", uz: "Pilar, Argentina", en: "Pilar, Argentina" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Прошёл европейские юниорские серии Формулы 3 и Формулы 2. Неожиданно дебютировал в Ф1 в середине сезона 2024 года за Williams и закрепился в грид, присоединившись к Alpine.",
      uz: "Yevropadagi Formula 3 va Formula 2 yosh haydovchilar seriyalarini bosib o‘tgan. 2024-yil mavsum o‘rtasida Williams tarkibida kutilmaganda Formula 1 ga debyut qilgan va Alpine jamoasiga qo‘shilib gridda mustahkam o‘rin egallagan.",
      en: "Came through the European Formula 3 and Formula 2 junior series. He made a surprise mid-season F1 debut with Williams in 2024 and secured a full-time grid seat by joining Alpine.",
    },
  },
  {
    id: "albon", name: "Алекс Албон", number: "23", teamId: "williams", nationality: "th",
    born: { year: 1996, place: { ru: "Лондон, Великобритания", uz: "London, Buyuk Britaniya", en: "London, United Kingdom" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Гонщик британо-тайского происхождения, выступающий под тайским флагом. Дебютировал в Ф1 в 2019-м, провёл два сезона в Red Bull, на год выпал из грид и вернулся в Williams в 2022-м уже в роли лидера команды.",
      uz: "Britaniya-tailand kelib chiqishiga ega bo‘lgan, Tailand bayrog‘i ostida chiqadigan pilot. 2019-yilda Formula 1 ga debyut qilgan, Red Bullda ikki mavsum o‘tkazgan, bir yil gridda bo‘lmagan va 2022-yilda Williamsga jamoa yetakchisi sifatida qaytgan.",
      en: "A British-Thai driver competing under the Thai flag. He debuted in F1 in 2019, spent two seasons at Red Bull, dropped off the grid for a year, and returned to Williams in 2022 as team leader.",
    },
  },
  {
    id: "sainz", name: "Карлос Сайнс", number: "55", teamId: "williams", nationality: "es",
    born: { year: 1994, place: { ru: "Мадрид, Испания", uz: "Madrid, Ispaniya", en: "Madrid, Spain" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Сын раллийной легенды Карлоса Сайнса-старшего, начал гонки с картинга. Дебютировал в Ф1 в 2015-м, выступал за Renault, McLaren и Ferrari, одержав несколько гран-при побед, и перешёл в Williams в 2025-м.",
      uz: "Rally afsonasi Karlos Sains-katta o‘g‘li, kartingdan musobaqalarni boshlagan. 2015-yilda Formula 1 ga debyut qilgan, Renault, McLaren va Ferrari uchun chiqib bir nechta Grand Prix g‘alabalarini qo‘lga kiritgan va 2025-yilda Williamsga o‘tgan.",
      en: "Son of rally legend Carlos Sainz Sr., he started out in karting. He debuted in F1 in 2015, raced for Renault, McLaren and Ferrari with several Grand Prix wins, and moved to Williams in 2025.",
    },
  },
  {
    id: "lawson", name: "Лиам Лоусон", number: "30", teamId: "rb", nationality: "nz",
    born: { year: 2002, place: { ru: "Гастингс, Новая Зеландия", uz: "Xeystings, Yangi Zelandiya", en: "Hastings, New Zealand" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Воспитанник юниорской программы Red Bull, дебютировал в Ф1 в 2023 году заменой в середине сезона и с тех пор закрепился в семье команд Red Bull.",
      uz: "Red Bull yosh haydovchilar dasturi tarbiyalanuvchisi, 2023-yilda mavsum o‘rtasida almashtiruvchi sifatida Formula 1 ga debyut qilgan va o‘shandan beri Red Bull jamoalar oilasida mustahkamlangan.",
      en: "A product of the Red Bull junior programme, he debuted in F1 in 2023 as a mid-season substitute and has remained within the Red Bull family of teams since.",
    },
  },
  {
    id: "lindblad", name: "Арвид Линдблад", number: "—", teamId: "rb", nationality: "gb",
    born: { year: 2007, place: { ru: "Лондон, Великобритания", uz: "London, Buyuk Britaniya", en: "London, United Kingdom" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Самый молодой новичок сезона 2026 года, воспитанник юниорской программы Red Bull, прошедший Формулу 3 и Формулу 2. Дебютирует в Ф1 за Racing Bulls.",
      uz: "2026-mavsumning eng yosh yangi pilotasi, Formula 3 va Formula 2 ni bosib o‘tgan Red Bull yosh haydovchilar dasturi tarbiyalanuvchisi. Racing Bulls tarkibida Formula 1 ga debyut qilmoqda.",
      en: "The youngest rookie of the 2026 season, a Red Bull junior-programme graduate who came through Formula 3 and Formula 2. He makes his F1 debut with Racing Bulls.",
    },
  },
  {
    id: "hulkenberg", name: "Нико Хюлькенберг", number: "27", teamId: "audi", nationality: "de",
    born: { year: 1987, place: { ru: "Эммерих, Германия", uz: "Emmerix, Germaniya", en: "Emmerich, Germany" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Чемпион GP2 2009 года, дебютировал в Ф1 в 2010-м. Один из самых опытных пилотов грид, наконец поднялся на подиум в 2025 году после множества сезонов в середине пелотона.",
      uz: "2009-yilgi GP2 chempioni, 2010-yilda Formula 1 ga debyut qilgan. Gridning eng tajribali pilotlaridan biri, ko‘p yillik o‘rta qator mavsumlaridan so‘ng nihoyat 2025-yilda podiumga chiqqan.",
      en: "The 2009 GP2 champion, he debuted in F1 in 2010. One of the grid's most experienced drivers, he finally reached the podium in 2025 after many seasons in the midfield.",
    },
  },
  {
    id: "bortoleto", name: "Габриэль Бортолето", number: "5", teamId: "audi", nationality: "br",
    born: { year: 2004, place: { ru: "Сан-Паулу, Бразилия", uz: "San-Paulu, Braziliya", en: "São Paulo, Brazil" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Выиграл чемпионаты Формулы 3 в 2023-м и Формулы 2 в 2024 году подряд. Дебютировал в Ф1 в 2025-м, представляя бразильскую гоночную школу нового поколения.",
      uz: "2023-yilda Formula 3 va 2024-yilda Formula 2 chempionatlarida ketma-ket g‘olib bo‘lgan. 2025-yilda Formula 1 ga debyut qilib, Braziliyaning yangi avlod poyga maktabini namoyon qilmoqda.",
      en: "Won the Formula 3 title in 2023 and the Formula 2 title in 2024 back to back. He debuted in F1 in 2025, representing Brazil's new generation of racing talent.",
    },
  },
  {
    id: "ocon", name: "Эстебан Окон", number: "31", teamId: "haas", nationality: "fr",
    born: { year: 1996, place: { ru: "Эврё, Франция", uz: "Evre, Fransiya", en: "Évreux, France" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Чемпион Европейской Формулы 3 2014 года и GP3 2015 года. Дебютировал в Ф1 в 2016-м, одержал победу на Гран-при Венгрии 2021 года и присоединился к Haas в 2025-м.",
      uz: "2014-yilgi Yevropa Formula 3 va 2015-yilgi GP3 chempioni. 2016-yilda Formula 1 ga debyut qilgan, 2021-yilgi Vengriya Grand Prisida g‘alaba qozongan va 2025-yilda Haasga qo‘shilgan.",
      en: "Champion of European Formula 3 in 2014 and GP3 in 2015. He debuted in F1 in 2016, won the 2021 Hungarian Grand Prix, and joined Haas in 2025.",
    },
  },
  {
    id: "bearman", name: "Оливер Бирман", number: "87", teamId: "haas", nationality: "gb",
    born: { year: 2005, place: { ru: "Челмсфорд, Англия", uz: "Chelmsford, Angliya", en: "Chelmsford, England" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Воспитанник академии Ferrari, экстренно дебютировавший в Ф1 на Гран-при Саудовской Аравии 2024 года, заменив заболевшего Карлоса Сайнса. С 2025 года выступает на постоянной основе за Haas.",
      uz: "Ferrari akademiyasi tarbiyalanuvchisi, 2024-yilgi Saudiya Arabistoni Grand Prisida kasal bo‘lib qolgan Karlos Sains o‘rniga shoshilinch Formula 1 debyutini qilgan. 2025-yildan Haas uchun doimiy asosda chiqadi.",
      en: "A Ferrari Driver Academy product who made an emergency F1 debut at the 2024 Saudi Arabian Grand Prix, standing in for an ill Carlos Sainz. He has raced full-time for Haas since 2025.",
    },
  },
  {
    id: "perez", name: "Серхио Перес", number: "11", teamId: "cadillac", nationality: "mx",
    born: { year: 1990, place: { ru: "Гвадалахара, Мексика", uz: "Gvadalaxara, Meksika", en: "Guadalajara, Mexico" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Начал картинг в шесть лет и стал первым мексиканским пилотом Ф1 за поколение. Дебютировал в 2011-м, одержал несколько побед за Red Bull и после годового перерыва вернулся в 2026-м за новый американский Cadillac.",
      uz: "Olti yoshida kartingni boshlagan va bir avlod davomida birinchi meksikalik Formula 1 pilotasi bo‘lgan. 2011-yilda debyut qilgan, Red Bull uchun bir nechta g‘alaba qozongan va bir yillik tanaffusdan so‘ng 2026-yilda yangi amerikalik Cadillac jamoasiga qaytgan.",
      en: "Started karting at six and became the first Mexican F1 driver in a generation. He debuted in 2011, took several wins with Red Bull, and returned in 2026 for the new American Cadillac team after a year away.",
    },
  },
  {
    id: "bottas", name: "Валттери Боттас", number: "77", teamId: "cadillac", nationality: "fi",
    born: { year: 1989, place: { ru: "Настола, Финляндия", uz: "Nastola, Finlyandiya", en: "Nastola, Finland" } },
    titles: 0, titleYears: [],
    bio: {
      ru: "Чемпион GP3 2011 года, дебютировал в Ф1 в 2013-м. Пять сезонов был напарником Льюиса Хэмилтона в Mercedes с несколькими гран-при победами и присоединился к Cadillac в 2026-м.",
      uz: "2011-yilgi GP3 chempioni, 2013-yilda Formula 1 ga debyut qilgan. Besh mavsum Mercedesda Lyuis Xemiltonning jamoadoshi bo‘lib, bir nechta Grand Prix g‘alabalarini qo‘lga kiritgan va 2026-yilda Cadillacga qo‘shilgan.",
      en: "The 2011 GP3 champion, he debuted in F1 in 2013. He spent five seasons as Lewis Hamilton's teammate at Mercedes with several Grand Prix wins, and joined Cadillac in 2026.",
    },
  },
];

export const getDriversByTeam = (teamId: string) => DRIVERS.filter((d) => d.teamId === teamId);
export const getDriver = (id: string) => DRIVERS.find((d) => d.id === id);
