import { Firm } from "../types";
import { CATEGORIES, DISTRICTS } from "../constants";

export const TOTAL_FIRMS = 86420;

// ── Deterministic pseudo-random (seeded) ─────────────────────────
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ── Name building blocks ─────────────────────────────────────────
const PREFIXES = [
  "Czech", "Bohemia", "Moravia", "Praha", "Brno", "Ostrava", "Plzeň",
  "Liberec", "Olomouc", "Zlín", "Central", "Euro", "Nova", "Pro",
  "Top", "First", "Smart", "Eco", "Bio", "Green", "Blue", "Fast",
  "Digi", "Mega", "Ultra", "Flex", "Prima", "Royal", "Star", "Global",
  "Uni", "Multi", "Alfa", "Beta", "Sigma", "Delta", "Omega", "Vega",
  "Lux", "Max", "Optim", "Rapid", "Solid", "Best", "Master", "Power",
  "Tech", "Net", "Sol", "Agro", "Hydro", "Thermo", "Aero", "Nano",
];

const SUFFIX_MAP: Record<string, string[]> = {
  "Průmysl & Technologie": ["Tech", "Industrie", "Výroba", "Systems", "Engineering"],
  "Fotovoltaika & Solární energie": ["Solar", "Energy", "Solární", "Sun", "Watt"],
  "3D tisk & Prototypování": ["Print", "3D Lab", "Prototyp", "Maker", "Design3D"],
  "Potraviny & Nápoje": ["Food", "Potraviny", "Gusto", "Farm", "Drinks"],
  "Móda & Outdoor": ["Fashion", "Outdoor", "Wear", "Style", "Gear"],
  "IT & Software": ["Soft", "Digital", "Code", "Cloud", "IT Solutions"],
  "Stavebnictví & Řemesla": ["Stav", "Build", "Stavby", "Construct", "Domy"],
  "Zdraví & Kosmetika": ["Health", "Kosmetika", "Wellness", "Beauty", "Care"],
  "Zemědělství & Zahradnictví": ["Agro", "Farm", "Zahrada", "Garden", "Harvest"],
  "Elektrotechnika": ["Elektro", "Volt", "Circuit", "Wire", "Electric"],
  "Strojírenství & CNC": ["CNC", "Stroj", "Metal", "Precision", "Machine"],
  "Dřevovýroba & Nábytek": ["Wood", "Dřevo", "Nábytek", "Furniture", "Oak"],
  "Kovárna & Zámečnictví": ["Kovárna", "Iron", "Steel", "Forge", "Ocel"],
  "Automobilový průmysl": ["Auto", "Car", "Motor", "Drive", "Parts"],
  "Textil & Oděvy": ["Textil", "Fabric", "Stitch", "Oděvy", "Cotton"],
  "Obaly & Balení": ["Pack", "Obal", "Box", "Wrap", "Container"],
  "Chemie & Plastové výrobky": ["Chem", "Plast", "Polymer", "Resin", "Lab"],
  "Tiskárny & Polygrafie": ["Print", "Tisk", "Grafik", "Press", "Ink"],
  "Ekologie & Recyklace": ["Eco", "Recykl", "Green", "Enviro", "Clean"],
  "Logistika & Doprava": ["Trans", "Cargo", "Spedice", "Express", "Move"],
  "Marketing & Reklama": ["Media", "Reklama", "Brand", "Creative", "Ads"],
  "Vzdělávání & Poradenství": ["Edu", "Academy", "Consult", "Training", "Learn"],
  "Sport & Volný čas": ["Sport", "Fit", "Active", "Play", "Game"],
  "Hračky & Dětské zboží": ["Toys", "Hračky", "Kids", "Baby", "Fun"],
  "Sklo & Keramika": ["Glass", "Sklo", "Crystal", "Porcelán", "Bor"],
  "Papír & Kartonáž": ["Paper", "Papír", "Karton", "Sheet", "Note"],
  "Elektroinstalace": ["Instal", "Elektro", "Kabel", "Switch", "Montáž"],
  "Čistící prostředky": ["Clean", "Čistič", "Hygiena", "Wash", "Pure"],
  "Bezpečnost & Ochrana": ["Secure", "Guard", "Safety", "Shield", "Lock"],
  "Veterinární potřeby": ["Vet", "Pet", "Animal", "Zoo", "Fauna"],
  "Svíčky & Dekorace": ["Candle", "Svíčka", "Dekor", "Aroma", "Vosk"],
  "Kožené výrobky": ["Leather", "Kůže", "Craft", "Belt", "Bag"],
  "Hudební nástroje": ["Music", "Sound", "Audio", "Tone", "Instrument"],
  "Cukrářství & Pekárny": ["Bakery", "Pekárna", "Cake", "Sweet", "Koláč"],
  "Nářadí & Nástroje": ["Tool", "Nářadí", "Nástroj", "Vrták", "Hammer"],
  "Zahradní technika": ["Garden", "Sekačka", "Trávník", "Flora", "Leaf"],
  "Optika & Přístroje": ["Optic", "Optika", "Lens", "Vision", "Scope"],
  "Vodoinstalatérství & Topení": ["Aqua", "Voda", "Topení", "Pipe", "Kotel"],
  "Doplňky stravy": ["Nutri", "Vitamin", "Suppl", "Protein", "Fit"],
  "Zvířecí krmivo": ["Feed", "Krmivo", "Pet Food", "Granule", "Zoo"],
};

const ENTITY_TYPES = ["s.r.o.", "a.s.", "s.r.o.", "s.r.o.", ""];
const FIRST_NAMES = [
  "Jan", "Petr", "Martin", "Tomáš", "Jiří", "Pavel", "Michal", "Ondřej",
  "David", "Lukáš", "Filip", "Adam", "Jakub", "Marek", "Radek",
  "Jana", "Marie", "Eva", "Kateřina", "Lucie", "Hana", "Petra", "Anna",
  "Tereza", "Lenka", "Markéta", "Barbora", "Alena", "Monika", "Ivana",
];
const LAST_NAMES = [
  "Novák", "Svoboda", "Novotný", "Dvořák", "Černý", "Procházka", "Kučera",
  "Veselý", "Horák", "Němec", "Marek", "Pokorný", "Pospíšil", "Hájek",
  "Jelínek", "Král", "Růžička", "Beneš", "Fiala", "Sedláček",
  "Nováková", "Svobodová", "Černá", "Dvořáková", "Horáková", "Králová",
  "Marková", "Veselá", "Tichá", "Fialová",
];

const FIRM_PHOTOS = [
  "/images/katalog/3D-tisk-ukazka-barev-stojanky-na-mobil-a-zetony-do-kosiku-640x480.jpg",
  "/images/katalog/900x600-SYNBIOTEX-air-640x480.jpg",
  "/images/katalog/bezbarierovy-dum-640x480.jpg",
  "/images/katalog/enerca-power-logo-640x480.jpg",
  "/images/katalog/fotovoltaika-Vsevid-640x480.jpg",
  "/images/katalog/logo-Jiri-Vacek-VOPP-640x480.jpg",
  "/images/katalog/logo-RPM-garage-640x480.jpg",
  "/images/katalog/Melivita-svacinka-logo-640x480.jpg",
  "/images/katalog/OKA-flights-services-logo-640x480.jpg",
  "/images/katalog/Olsar-stresni-kos-640x480.png",
  "/images/katalog/syrarna-rolls-syry-640x480.jpg",
  "/images/katalog/Zahrada-zivlu-640x480.jpg",
];

const DESC_TEMPLATES = [
  "Výroba a distribuce kvalitních produktů v oblasti {cat} pro český a evropský trh.",
  "Český výrobce a dodavatel v segmentu {cat}. Certifikovaná kvalita.",
  "Specializace na {cat}. Řešení na klíč pro firmy i domácnosti.",
  "Profesionální služby v oblasti {cat} s garancí spokojenosti.",
  "Tradiční česká firma v oboru {cat} s moderním přístupem.",
];

// ── Generator per index ──────────────────────────────────────────
function generateFirmByIndex(index: number): Firm {
  const rand = seededRandom(42 + index * 13);
  const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)];

  const primaryCategory = CATEGORIES[index % CATEGORIES.length] as string;

  // Weighted district distribution
  const WEIGHTED_DISTRICTS = [
    ...Array(8).fill("Praha"),
    ...Array(5).fill("Brno-město"),
    ...Array(3).fill("Ostrava-město"),
    ...Array(2).fill("Plzeň-město"),
    ...Array(2).fill("Olomouc"),
    ...Array(2).fill("Liberec"),
    ...DISTRICTS,
  ] as string[];
  const district = index < DISTRICTS.length
    ? (DISTRICTS[index] as string)
    : pick(WEIGHTED_DISTRICTS);

  const tierRoll = rand();
  const tier: Firm["tier"] = tierRoll < 0.58 ? "basic" : tierRoll < 0.89 ? "premium" : "business";

  const suffixes = SUFFIX_MAP[primaryCategory] || ["CZ", "Pro"];
  const prefix = pick(PREFIXES);
  const suffix = pick(suffixes);
  const entity = pick(ENTITY_TYPES);
  const distShort = district.split("-")[0].split(" ")[0];
  const name = `${prefix}${suffix} ${distShort}${entity ? " " + entity : ""}`;

  const maxCats = tier === "business" ? 4 : tier === "premium" ? 3 : 1;
  const extraCount = Math.floor(rand() * maxCats);
  const categories = [primaryCategory];
  if (extraCount > 0) {
    for (let i = 0; i < extraCount; i++) {
      const cat = CATEGORIES[Math.floor(rand() * CATEGORIES.length)] as string;
      if (!categories.includes(cat)) categories.push(cat);
    }
  }

  const firstName = pick(FIRST_NAMES);
  const lastName = pick(LAST_NAMES);
  const contactPerson = `${firstName} ${lastName}`;
  const emailDomain = name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12);
  const email = `${lastName.toLowerCase().replace(/[^a-z]/g, "")}@${emailDomain}.cz`;
  const phone = `+420 ${200 + Math.floor(rand() * 600)} ${100 + Math.floor(rand() * 900)} ${100 + Math.floor(rand() * 900)}`;
  const ico = String(10000000 + Math.floor(rand() * 89999999));

  const minRating = tier === "business" ? 4.5 : tier === "premium" ? 4.0 : 3.5;
  const rating = Math.round((minRating + rand() * (5.0 - minRating)) * 10) / 10;
  const verified = rand() < (tier === "business" ? 1 : tier === "premium" ? 0.9 : 0.6);
  const hasWebsite = tier === "business" ? true : tier === "premium" ? rand() < 0.9 : rand() < 0.5;
  const website = hasWebsite ? `https://www.${emailDomain}.cz` : "";

  const descTemplate = pick(DESC_TEMPLATES);
  const description = descTemplate.replace("{cat}", primaryCategory.toLowerCase());

  const maxPhotos = tier === "business" ? 3 : tier === "premium" ? 2 : 1;
  const photoCount = Math.floor(rand() * (maxPhotos + 1));
  const photos = Array.from({ length: photoCount }, (_, j) => FIRM_PHOTOS[(index + j) % FIRM_PHOTOS.length]);

  const dayOffset = Math.floor(rand() * 730);
  const created = new Date(2023, 0, 1);
  created.setDate(created.getDate() + dayOffset);

  return {
    id: `f${index + 1}`,
    name,
    ico,
    contactPerson,
    email,
    phone,
    categories,
    district,
    tier,
    website,
    description,
    verified,
    rating,
    photos,
    createdAt: created.toISOString(),
  };
}

// ── Page-based generation (on demand, 100 per page) ──────────────
export function getFirmsPage(page: number, pageSize: number): Firm[] {
  const start = (page - 1) * pageSize;
  const count = Math.min(pageSize, TOTAL_FIRMS - start);
  if (count <= 0) return [];
  return Array.from({ length: count }, (_, i) => generateFirmByIndex(start + i));
}

// ── Sample for analytics, emailing, and other features ───────────
export const firms: Firm[] = getFirmsPage(1, 500);
