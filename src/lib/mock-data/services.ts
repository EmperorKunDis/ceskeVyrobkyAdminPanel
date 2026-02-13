import { Service } from "../types";

// ── Deterministic pseudo-random (seeded) ─────────────────────────
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ── Templates per service type ──────────────────────────────────

const TEMPLATES_3D: { title: string; desc: string }[] = [
  { title: "Prototyp průmyslového dílu – FDM", desc: "Výroba funkčního prototypu z ABS pro testování před sériovou výrobou." },
  { title: "Architektonický model – SLA", desc: "Detailní architektonický model v měřítku 1:100. Pryskyřicový tisk s vysokým rozlišením." },
  { title: "Malosériová výroba – držáky", desc: "Série 200 ks vlastních držáků z PETG materiálu, odolného vůči UV záření." },
  { title: "Prototyp obalového designu", desc: "3D tisk prototypu nového designu obalů pro klientskou prezentaci." },
  { title: "Výroba forem pro silikonové odlitky", desc: "Tisk forem pro výrobu silikonových odlitků na kosmetické a potravinářské obaly." },
  { title: "Náhradní díly – reverzní inženýring", desc: "Reverzní inženýring a 3D tisk nedostupných náhradních dílů." },
  { title: "Školní pomůcky – anatomické modely", desc: "Sada anatomických modelů pro vzdělávací účely. Barevný vícekomponentní tisk." },
  { title: "Prototyp solárního uchycení", desc: "Prototyp nového systému uchycení solárních panelů na šikmou střechu." },
  { title: "Funkční prototyp IoT senzoru", desc: "3D tisk krytu pro IoT senzor s integrovaným uchycením a ventilačními otvory." },
  { title: "Designový mockup produktu", desc: "Full-scale mockup nového spotřebního produktu pro focení a marketingové účely." },
  { title: "Dentální modely – SLA", desc: "Přesné dentální modely pro ortodontické účely. Biokompatibilní pryskyřice." },
  { title: "Průmyslový přípravek – Nylon SLS", desc: "Výroba přípravku pro montážní linku z nylonu PA12 technologií SLS." },
  { title: "Malosériová výroba – konektory", desc: "Série 500 ks plastových konektorů pro elektrotechnický průmysl." },
  { title: "Prototyp hračky", desc: "Tisk prototypu nové řady dřevo-plastových hraček pro bezpečnostní testy." },
  { title: "Model budovy pro developera", desc: "Detailní architektonický model rezidenčního projektu v měřítku 1:200." },
];

const TEMPLATES_ABET: { title: string; desc: string }[] = [
  { title: "Kompletace reklamních materiálů", desc: "Kompletace, skládání a balení reklamních letáků a katalogů. 10 000 ks." },
  { title: "Digitalizace archivních dokumentů", desc: "Skenování a digitalizace papírových archivů. OCR zpracování." },
  { title: "Etiketování a balení výrobků", desc: "Etiketování sklenic s potravinářskými výrobky. Ruční aplikace etiket." },
  { title: "Třídění a kontrola kvality dílů", desc: "Vizuální kontrola kvality a třídění obráběných dílů. Měření tolerance." },
  { title: "Montáž dárkových setů", desc: "Kompletace dárkových balení – skládání krabiček, vkládání produktů, přidání vizitek." },
  { title: "Šroubovací a montážní práce", desc: "Montáž drobných elektrotechnických komponent. 5 000 ks měsíčně." },
  { title: "Balení a expedice e-shopových zásilek", desc: "Fulfillment služby – balení produktů, tisk štítků, expedice zásilek." },
  { title: "Ruční lepení a kompletace obalů", desc: "Lepení a kompletace speciálních obalů, které nelze zpracovat strojově." },
  { title: "Příprava mailingových zásilek", desc: "Kompletace obálek s reklamními materiály, adresování, třídění dle PSČ." },
  { title: "Kontrola a přebalení kosmetických výrobků", desc: "Kontrola kvality, přebalení a etiketování kosmetických produktů." },
];

const TEMPLATES_CLUB: { title: string; desc: string }[] = [
  { title: "Networking event – měsíční setkání", desc: "Měsíční setkání členů Podnikatelského klubu s přednáškou a networkingem." },
  { title: "Workshop: Digitální marketing pro výrobce", desc: "Celodenní workshop zaměřený na online marketing pro české výrobce." },
  { title: "B2B matchmaking – strojírenství", desc: "Organizace B2B setkání firem ze strojírenského sektoru. Speed dating formát." },
  { title: "Členský balíček – kvartální", desc: "Příprava a distribuce členských balíčků pro BUSINESS členy." },
  { title: "Seminář: Dotace a granty 2025", desc: "Informační seminář o dostupných dotacích a grantech pro malé a střední firmy." },
  { title: "Exkurze: Továrna na 3D tisk", desc: "Organizovaná návštěva moderní továrny na 3D tisk pro členy klubu." },
  { title: "Workshop: Export a mezinárodní obchod", desc: "Praktický workshop o exportních příležitostech pro české výrobce." },
  { title: "Vánoční gala členů klubu", desc: "Slavnostní večer s předáváním cen nejlepším členům roku." },
];

const TEMPLATES_MARKETING: { title: string; desc: string }[] = [
  { title: "Tvorba prezentačního webu", desc: "Design a vývoj responzivního prezentačního webu s galerií a kontaktním formulářem." },
  { title: "SEO optimalizace", desc: "Kompletní SEO audit a optimalizace webu. Technické SEO, on-page, link building." },
  { title: "PPC reklamní kampaň", desc: "PPC kampaň na Google a Seznam. Měsíční správa a optimalizace rozpočtu." },
  { title: "Tvorba e-shopu", desc: "Vývoj satelitního e-shopu s napojením na katalog ČeskéProdukty.cz." },
  { title: "Správa sociálních sítí", desc: "Měsíční správa Facebooku a Instagramu. Tvorba obsahu, plánování, reporting." },
  { title: "Brandingový balíček", desc: "Kompletní vizuální identita – logo, vizitky, hlavičkový papír, brand manuál." },
  { title: "Video produkce – firemní spot", desc: "Natočení a střih firemního prezentačního videa. 60–90 sekund." },
  { title: "Obsahový marketing – blog", desc: "Tvorba odborných článků a blogových příspěvků pro zvýšení organické návštěvnosti." },
  { title: "Redesign firemního webu", desc: "Kompletní redesign stávajícího webu s moderním UX/UI a rychlým načítáním." },
  { title: "Fotografování produktů", desc: "Profesionální produktové fotografie pro e-shop a katalog. 50 produktů." },
];

const CLIENT_NAMES = [
  "ProfiCNC Plzeň s.r.o.", "StavProjekt Morava s.r.o.", "ElektroMont CZ s.r.o.",
  "PackTech s.r.o.", "Přírodní kosmetika Botanica", "AutoDíly Středočeský s.r.o.",
  "Edu Centrum s.r.o.", "SunPower Czech a.s.", "PrintMaster CZ a.s.",
  "DataSys Technologies a.s.", "BioFarm Šumava s.r.o.", "CNC Precision s.r.o.",
  "AromaSvíčky Handmade", "Pivovar Hrabal", "SolidVision s.r.o.",
  "Solar Panels CZ a.s.", "MediaWorks s.r.o.", "SecureGuard CZ s.r.o.",
  "SmartHome CZ s.r.o.", "GreenEnergy Solutions a.s.", "Kovárna Vítkovice s.r.o.",
  "CzechOutdoor s.r.o.", "TextilDesign Praha s.r.o.", "Dřevotvar Český Krumlov",
  "VitaSupplements a.s.", "PetFood CZ s.r.o.", "TransCargo CZ s.r.o.",
  "Hračky Pohádka s.r.o.", "CleanPro Chemicals s.r.o.", "SportGear Česko s.r.o.",
  "OptiVision s.r.o.", "TopenářiCZ s.r.o.", "EcoRecycling Morava",
  "LeatherCraft Jihlava", "MusicStore.cz s.r.o.", "FotoLab Express s.r.o.",
  "Skleněné Studio Nový Bor", "FreshJuice CZ s.r.o.", "TechnoWeld Ostrava s.r.o.",
  "Solar Invest Morava a.s.", "3D Print Lab Brno", "Mlýn Podlesí s.r.o.",
];

function generateServices(count: number): Service[] {
  const rand = seededRandom(99);
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

  // Type distribution: ~35% 3D, ~25% abet, ~20% club, ~20% marketing
  const typeDistribution: Service["type"][] = [];
  for (let i = 0; i < count; i++) {
    const r = rand();
    if (r < 0.35) typeDistribution.push("3d_printing");
    else if (r < 0.60) typeDistribution.push("abethandicap");
    else if (r < 0.80) typeDistribution.push("business_club");
    else typeDistribution.push("marketing");
  }

  const templateMap = {
    "3d_printing": TEMPLATES_3D,
    abethandicap: TEMPLATES_ABET,
    business_club: TEMPLATES_CLUB,
    marketing: TEMPLATES_MARKETING,
  };

  const result: Service[] = [];

  for (let i = 0; i < count; i++) {
    const type = typeDistribution[i];
    const templates = templateMap[type];
    const template = pick(templates);

    const clientName = type === "business_club" ? "Podnikatelský klub ČP" : pick(CLIENT_NAMES);

    // Status distribution: 20% new, 35% in_progress, 40% completed, 5% cancelled
    const statusRoll = rand();
    let status: Service["status"];
    if (statusRoll < 0.20) status = "new";
    else if (statusRoll < 0.55) status = "in_progress";
    else if (statusRoll < 0.95) status = "completed";
    else status = "cancelled";

    // Value ranges by type
    const valueRanges = {
      "3d_printing": [5000, 45000],
      abethandicap: [12000, 75000],
      business_club: [15000, 50000],
      marketing: [25000, 120000],
    };
    const [minVal, maxVal] = valueRanges[type];
    const value = Math.round((minVal + rand() * (maxVal - minVal)) / 500) * 500;

    // Progress
    let progress: number | undefined;
    if (status === "in_progress") {
      progress = Math.round(10 + rand() * 80);
    } else if (status === "completed") {
      progress = 100;
    }

    // Dates: spread over last 120 days
    const daysAgo = Math.floor(rand() * 120);
    const created = new Date(2025, 1, 10);
    created.setDate(created.getDate() - daysAgo);
    created.setHours(8 + Math.floor(rand() * 10), Math.floor(rand() * 60));

    let completedAt: string | undefined;
    if (status === "completed") {
      const completedDate = new Date(created);
      completedDate.setDate(completedDate.getDate() + 5 + Math.floor(rand() * 30));
      if (completedDate > new Date(2025, 1, 10)) {
        completedDate.setTime(new Date(2025, 1, 10).getTime() - Math.floor(rand() * 7) * 86400000);
      }
      completedAt = completedDate.toISOString();
    }

    result.push({
      id: `s${i + 1}`,
      type,
      title: template.title,
      clientName,
      description: template.desc,
      status,
      value,
      progress,
      createdAt: created.toISOString(),
      completedAt,
    });
  }

  return result;
}

export const services: Service[] = generateServices(42);
