import { PricingTier } from "./types";

export const CATEGORIES = [
  "Průmysl & Technologie",
  "Fotovoltaika & Solární energie",
  "3D tisk & Prototypování",
  "Potraviny & Nápoje",
  "Móda & Outdoor",
  "IT & Software",
  "Stavebnictví & Řemesla",
  "Zdraví & Kosmetika",
  "Zemědělství & Zahradnictví",
  "Elektrotechnika",
  "Strojírenství & CNC",
  "Dřevovýroba & Nábytek",
  "Kovárna & Zámečnictví",
  "Automobilový průmysl",
  "Textil & Oděvy",
  "Obaly & Balení",
  "Chemie & Plastové výrobky",
  "Tiskárny & Polygrafie",
  "Ekologie & Recyklace",
  "Logistika & Doprava",
  "Marketing & Reklama",
  "Vzdělávání & Poradenství",
  "Sport & Volný čas",
  "Hračky & Dětské zboží",
  "Sklo & Keramika",
  "Papír & Kartonáž",
  "Elektroinstalace",
  "Čistící prostředky",
  "Bezpečnost & Ochrana",
  "Veterinární potřeby",
  "Svíčky & Dekorace",
  "Kožené výrobky",
  "Hudební nástroje",
  "Cukrářství & Pekárny",
  "Nářadí & Nástroje",
  "Zahradní technika",
  "Optika & Přístroje",
  "Vodoinstalatérství & Topení",
  "Doplňky stravy",
  "Zvířecí krmivo",
] as const;

export const DISTRICTS = [
  "Praha",
  "Brno-město",
  "Ostrava-město",
  "Plzeň-město",
  "Liberec",
  "Olomouc",
  "České Budějovice",
  "Hradec Králové",
  "Ústí nad Labem",
  "Pardubice",
  "Zlín",
  "Havlíčkův Brod",
  "Jihlava",
  "Karlovy Vary",
  "Kladno",
  "Mladá Boleslav",
  "Most",
  "Opava",
  "Prostějov",
  "Přerov",
  "Tábor",
  "Třebíč",
  "Trutnov",
  "Znojmo",
  "Frýdek-Místek",
  "Karviná",
  "Kolín",
  "Kroměříž",
  "Kutná Hora",
  "Louny",
  "Mělník",
  "Nový Jičín",
  "Pelhřimov",
  "Písek",
  "Rakovník",
  "Rokycany",
  "Rychnov nad Kněžnou",
  "Semily",
  "Sokolov",
  "Strakonice",
  "Svitavy",
  "Šumperk",
  "Teplice",
  "Uherské Hradiště",
  "Vsetín",
  "Vyškov",
  "Žďár nad Sázavou",
  "Benešov",
  "Beroun",
  "Blansko",
  "Bruntál",
  "Břeclav",
  "Česká Lípa",
  "Český Krumlov",
  "Děčín",
  "Domažlice",
  "Hodonín",
  "Cheb",
  "Chomutov",
  "Chrudim",
  "Jablonec nad Nisou",
  "Jeseník",
  "Jičín",
  "Jindřichův Hradec",
  "Klatovy",
  "Litoměřice",
  "Náchod",
  "Nymburk",
  "Prachatice",
  "Příbram",
  "Tachov",
] as const;

export const TIER_LABELS = {
  basic: { label: "BASIC", color: "default" as const },
  premium: { label: "PREMIUM", color: "warning" as const },
  business: { label: "BUSINESS", color: "success" as const },
};

export const TIER_COLORS = {
  basic: "#71717a",
  premium: "#f59e0b",
  business: "#10b981",
};

export const REGISTRATION_STATUSES = {
  pending: { label: "Čekající", color: "warning" as const },
  approved: { label: "Schválená", color: "success" as const },
  rejected: { label: "Zamítnutá", color: "danger" as const },
};

export const SERVICE_TYPES = {
  "3d_printing": { label: "3D tisk", color: "primary" as const },
  abethandicap: { label: "Abethandicap", color: "secondary" as const },
  business_club: { label: "Podnikatelský klub", color: "success" as const },
  marketing: { label: "Marketing & Web", color: "warning" as const },
};

export const SERVICE_STATUSES = {
  new: { label: "Nová", color: "primary" as const },
  in_progress: { label: "Probíhá", color: "warning" as const },
  completed: { label: "Dokončeno", color: "success" as const },
  cancelled: { label: "Zrušeno", color: "danger" as const },
};

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "BASIC",
    price: "Zdarma",
    priceNote: "navždy",
    description: "Základní zápis do katalogu českých firem",
    features: [
      "Zápis firmy do katalogu",
      "1 kategorie",
      "Základní profil firmy",
      "Kontaktní údaje",
      "Zobrazení na mapě",
      "Základní statistiky návštěvnosti",
    ],
    highlighted: false,
    cta: "Registrovat zdarma",
  },
  {
    name: "PREMIUM",
    price: "100 Kč",
    priceNote: "měsíčně",
    description: "Rozšířená prezentace a více kategorií",
    features: [
      "Vše z BASIC",
      "Až 5 kategorií",
      "Fotogalerie (až 10 fotek)",
      "Rozšířený popis firmy",
      "Prioritní zobrazení ve výsledcích",
      "Logo firmy v katalogu",
      "Hodnocení a recenze",
      "Podpora satelitního e-shopu",
    ],
    highlighted: true,
    cta: "Vyzkoušet PREMIUM",
  },
  {
    name: "BUSINESS",
    price: "4 900 Kč",
    priceNote: "měsíčně",
    description: "Kompletní řešení pro aktivní firmy",
    features: [
      "Vše z PREMIUM",
      "Neomezené kategorie",
      "Vlastní satelitní e-shop",
      "Členství v Podnikatelském klubu",
      "Přístup ke službě 3D tisk",
      "Prioritní podpora",
      "Měsíční report a analytika",
      "Individuální marketingová kampaň",
    ],
    highlighted: false,
    cta: "Kontaktovat obchod",
  },
];

export const CAMPAIGN_STATUSES = {
  draft: { label: "Koncept", color: "default" as const },
  scheduled: { label: "Naplánováno", color: "warning" as const },
  sent: { label: "Odesláno", color: "success" as const },
  cancelled: { label: "Zrušeno", color: "danger" as const },
};

export const EMAIL_TEMPLATES = [
  { key: "service_offer", label: "Nabídka služby" },
  { key: "newsletter", label: "Newsletter" },
  { key: "event_invite", label: "Pozvánka na akci" },
  { key: "custom", label: "Vlastní" },
] as const;

export const POST_STATUSES = {
  draft: { label: "Koncept", color: "default" as const },
  published: { label: "Publikováno", color: "success" as const },
  scheduled: { label: "Naplánováno", color: "warning" as const },
};

export const TEMPLATE_VARIABLES = [
  { key: "{{firmName}}", label: "Název firmy" },
  { key: "{{contactPerson}}", label: "Kontaktní osoba" },
  { key: "{{tier}}", label: "Tarif" },
  { key: "{{district}}", label: "Okres" },
  { key: "{{category}}", label: "Kategorie" },
  { key: "{{website}}", label: "Web firmy" },
] as const;

export const SHOP_CATEGORIES = {
  "3d_tisk": { label: "3D tisk", color: "primary" as const },
  kancelar: { label: "Kancelář", color: "secondary" as const },
  darky: { label: "Dárky & Dekorace", color: "warning" as const },
  hygiena: { label: "Hygiena & Čištění", color: "success" as const },
  sluzby: { label: "Služby", color: "danger" as const },
  potraviny: { label: "Potraviny", color: "default" as const },
};

export const NEWS_STATUSES = {
  draft: { label: "Koncept", color: "default" as const },
  published: { label: "Publikováno", color: "success" as const },
  archived: { label: "Archivováno", color: "secondary" as const },
};

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Katalog firem", href: "/dashboard/catalog", icon: "Building2" },
  { label: "Registrace", href: "/dashboard/registrations", icon: "UserPlus" },
  { label: "Produkty", href: "/dashboard/services", icon: "Package" },
  { label: "Obchod", href: "/dashboard/eshop", icon: "ShoppingCart" },
  { label: "Aktuality", href: "/dashboard/aktuality", icon: "Newspaper" },
  { label: "Emailing", href: "/dashboard/emailing", icon: "Mail" },
  { label: "Analytika", href: "/dashboard/analytics", icon: "BarChart3" },
] as const;

export const COMPANY_INFO = {
  name: "Vševid holding s.r.o.",
  ico: "17012562",
  address: "Ke Koulce 462/1, Praha 5 – Smíchov, 150 00",
  website: "ceskeprodukty.cz",
  people: [
    { name: "Martin Švanda", role: "CEO & Zakladatel" },
  ],
  social: {
    mission: "Sociální podnik zaměstnávající osoby se zdravotním postižením (OZP)",
  },
};
