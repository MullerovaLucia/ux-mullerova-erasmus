// Learning Agreement (PP02): testovacie dáta prototypu podľa Figma návrhu (K13).
// Predmety FEI = plán na zimný semester 3. roč. Bc. (Informatika), ponuka partnerskej školy je ukážková.
export type LaCourse = {
  name: string;
  ects: number;
  lang: string; // SK názov jazyka výučby
  langEn: string;
  desc?: string;
  descEn?: string;
  recognised?: boolean; // už sa v minulosti uznal – zobrazí sa navrchu ponuky
  // len pri vlastnom predmete (nie je v ponuke, musí ho schváliť koordinátor FEI)
  custom?: boolean;
  code?: string;
  syllabus?: string;
};

export type FeiCourse = { id: string; name: string; nameEn: string; credits: number; offers: LaCourse[] };

const en = { lang: "angličtina", langEn: "English" };

export const feiCourses: FeiCourse[] = [
  {
    id: "web",
    name: "Webové technológie",
    nameEn: "Web technologies",
    credits: 6,
    offers: [
      { name: "Web Development", ects: 6, ...en, recognised: true, desc: "Tvorba webových aplikácií – HTML, CSS, JavaScript.", descEn: "Building web applications – HTML, CSS, JavaScript." },
      { name: "Internet Applications", ects: 4.5, ...en, desc: "Klient-server aplikácie a webové služby.", descEn: "Client-server applications and web services." },
      { name: "Human-Computer Interaction", ects: 6, ...en, desc: "Návrh používateľských rozhraní a ich testovanie.", descEn: "Designing and testing user interfaces." },
    ],
  },
  {
    id: "db",
    name: "Databázové systémy",
    nameEn: "Database systems",
    credits: 6,
    offers: [
      { name: "Databases", ects: 6, ...en, recognised: true, desc: "Návrh relačných databáz, jazyk SQL a správa dát.", descEn: "Relational database design, SQL and data management." },
      { name: "Information Systems", ects: 6, ...en, desc: "Návrh a riadenie informačných systémov v organizácii.", descEn: "Designing and managing information systems in an organisation." },
      { name: "Data Science", ects: 6, ...en, desc: "Spracovanie a analýza dát, základy strojového učenia.", descEn: "Data processing and analysis, basics of machine learning." },
    ],
  },
  {
    id: "net",
    name: "Počítačové siete",
    nameEn: "Computer networks",
    credits: 6,
    offers: [
      { name: "Computer Networks", ects: 6, ...en, desc: "Princípy počítačových sietí, protokoly TCP/IP a smerovanie.", descEn: "Principles of computer networks, TCP/IP and routing." },
      { name: "Network Security", ects: 6, ...en, desc: "Zabezpečenie sietí, šifrovanie a ochrana pred útokmi.", descEn: "Network security, encryption and protection against attacks." },
      { name: "Mobile Networks", ects: 4, ...en, desc: "Mobilné siete 4G a 5G a bezdrôtová komunikácia.", descEn: "4G and 5G mobile networks and wireless communication." },
    ],
  },
  {
    id: "se",
    name: "Softvérové inžinierstvo",
    nameEn: "Software engineering",
    credits: 6,
    offers: [
      { name: "Software Engineering", ects: 6, ...en, desc: "Životný cyklus softvéru – požiadavky, návrh a testovanie.", descEn: "Software life cycle – requirements, design and testing." },
      { name: "Agile Software Development", ects: 6, ...en, desc: "Agilné metódy vývoja softvéru v tímovom projekte.", descEn: "Agile software development in a team project." },
      { name: "Software Testing", ects: 4, ...en, desc: "Testovanie softvéru, testovacie prípady a automatizácia testov.", descEn: "Software testing, test cases and test automation." },
    ],
  },
  {
    id: "ai",
    name: "Umelá inteligencia",
    nameEn: "Artificial intelligence",
    credits: 6,
    offers: [
      { name: "Artificial Intelligence", ects: 6, ...en, desc: "Základy umelej inteligencie – prehľadávanie, logika a učenie.", descEn: "Basics of AI – search, logic and learning." },
      { name: "Machine Learning", ects: 6, ...en, desc: "Metódy strojového učenia a ich použitie na reálnych dátach.", descEn: "Machine learning methods applied to real data." },
    ],
  },
];

export const LA_TOTAL = feiCourses.reduce((sum, c) => sum + c.credits, 0);
