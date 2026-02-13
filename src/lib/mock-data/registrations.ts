import { Registration } from "../types";
import { CATEGORIES, DISTRICTS } from "../constants";

// ── Deterministic pseudo-random (seeded) ─────────────────────────
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const FIRM_NAMES = [
  "Vinařství Morava", "CyberSec Praha", "Řeznictví U Říčky", "DesignStudio Brno",
  "Elektro Servis Jih", "MetalForm", "GardenPro CZ", "BioCosmetics Lab",
  "Autodoprava Sever", "PrintWorks Plzeň", "SolarTech Pardubice", "SportFit",
  "Obalový Servis", "QuickParts CZ", "DřevoDesign Šumava", "AquaInstall",
  "FotoStudio Olomouc", "BezpečnostPro", "KovoPlast Ostrava", "ZahradaServis",
  "TextilModa", "ChemLab Brno", "PapírExpres", "EkoRecykl Morava",
  "DigitalAgency CZ", "AutoElektro Plus", "PekárnaNaSídlišti", "VetKlinika Praha",
  "KůžeDesign", "HudebníSvět Plzeň", "ToyFactory CZ", "SkloArt Nový Bor",
  "NářadíProfi", "OptikaPlus", "TopenářiExpres", "VitaFarma CZ",
  "KrmivoBio", "SvíčkyNaPřání", "SportGym Olomouc", "EduTraining CZ",
  "BuildPro Zlín", "NanoTech Brno", "CNC Master Plzeň", "LogiTrans CZ",
  "FreshFood Vysočina",
];

const FIRST_NAMES = [
  "Jiří", "Tomáš", "Petr", "Klára", "Milan", "David", "Radka", "Markéta",
  "Lukáš", "Zuzana", "Aleš", "Jakub", "Michal", "Roman", "Simona",
  "František", "Lenka", "Pavel", "Iveta", "Marek", "Ondřej", "Věra",
  "Daniel", "Hana", "Stanislav", "Robert", "Jana", "Filip", "Alena", "Václav",
  "Kateřina", "Martin", "Eva", "Radek", "Monika", "Vojtěch", "Petra",
  "Jaroslav", "Dagmar", "Ladislav", "Barbora", "Vladimír", "Lucie", "Igor", "Tereza",
];

const LAST_NAMES = [
  "Sedláček", "Novák", "Říčka", "Veselá", "Kratochvíl", "Hrubý", "Majerová",
  "Fialová", "Černý", "Bartošová", "Krejčí", "Dvořák", "Polák", "Šťastný",
  "Kolář", "Blažek", "Kopecký", "Malý", "Prokop", "Šimůnek",
  "Tůma", "Vávra", "Holub", "Bílek", "Mach", "Zeman", "Havel",
  "Kubát", "Dušek", "Brož", "Staněk", "Kříž", "Urban", "Janda",
  "Sýkora", "Beran", "Müller", "Kadlec", "Pokorný", "Vít", "Dostál",
  "Formánková", "Pospíšilová", "Bartoňová", "Kovářová",
];

const ENTITY_TYPES = ["s.r.o.", "a.s.", "s.r.o.", ""];

function generateRegistrations(count: number): Registration[] {
  const rand = seededRandom(77);
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];
  const pickN = <T,>(arr: T[], n: number): T[] => {
    const copy = [...arr];
    const result: T[] = [];
    for (let i = 0; i < Math.min(n, copy.length); i++) {
      const idx = Math.floor(rand() * copy.length);
      result.push(copy[idx]);
      copy.splice(idx, 1);
    }
    return result;
  };

  const REJECT_NOTES = [
    "Duplicitní registrace – firma již v katalogu pod jiným IČO.",
    "Neplatné IČO, registrace zamítnuta.",
    "Neúplné údaje, firma nekomunikuje. Zamítnuto po 14 dnech.",
    "Podezření na spam registraci.",
    "Firma nesplňuje podmínky katalogu – není český výrobce/poskytovatel.",
  ];

  const result: Registration[] = [];

  for (let i = 0; i < count; i++) {
    const firmBase = pick(FIRM_NAMES);
    const entity = pick(ENTITY_TYPES);
    const firmName = `${firmBase}${entity ? " " + entity : ""}`;

    const firstName = pick(FIRST_NAMES);
    const lastName = pick(LAST_NAMES);
    const contactPerson = `${firstName} ${lastName}`;
    const emailDomain = firmBase.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 14);
    const email = `${lastName.toLowerCase().replace(/[^a-z]/g, "")}@${emailDomain}.cz`;
    const phoneArea = 200 + Math.floor(rand() * 600);
    const phoneMid = 100 + Math.floor(rand() * 900);
    const phoneSuf = 100 + Math.floor(rand() * 900);
    const phone = `+420 ${phoneArea} ${phoneMid} ${phoneSuf}`;
    const ico = String(10000000 + Math.floor(rand() * 89999999));

    const tierRoll = rand();
    const tier: Registration["tier"] = tierRoll < 0.45 ? "basic" : tierRoll < 0.82 ? "premium" : "business";

    const catCount = tier === "business" ? 2 + Math.floor(rand() * 3) : tier === "premium" ? 1 + Math.floor(rand() * 2) : 1;
    const selectedCategories = pickN([...CATEGORIES], catCount);
    const district = pick([...DISTRICTS]);

    const hasWebsite = rand() < 0.6;
    const website = hasWebsite ? `https://www.${emailDomain}.cz` : "";

    // Status distribution: first 12 pending, next 24 approved, last ~9 rejected
    let status: Registration["status"];
    let note: string | undefined;
    if (i < 12) {
      status = "pending";
    } else if (i < 36) {
      status = "approved";
    } else {
      status = "rejected";
      note = pick(REJECT_NOTES);
    }

    // Dates: spread over last 60 days, newest first
    const daysAgo = Math.floor((i / count) * 60);
    const created = new Date(2025, 1, 10); // Feb 10, 2025
    created.setDate(created.getDate() - daysAgo);
    created.setHours(8 + Math.floor(rand() * 10), Math.floor(rand() * 60));

    result.push({
      id: `r${i + 1}`,
      firmName,
      contactPerson,
      email,
      phone,
      ico,
      tier,
      selectedCategories,
      district,
      website,
      status,
      note,
      createdAt: created.toISOString(),
    });
  }

  return result;
}

export const registrations: Registration[] = generateRegistrations(45);
