import { AnalyticsData, Activity, KpiData } from "../types";
import { firms, TOTAL_FIRMS } from "./firms";
import { CATEGORIES, DISTRICTS } from "../constants";

// ── Dynamically computed from sample, scaled to total ────────────

const SCALE_FACTOR = TOTAL_FIRMS / firms.length;

function computeCategoryStats(): AnalyticsData["categoryStats"] {
  const counts: Record<string, number> = {};
  for (const firm of firms) {
    for (const cat of firm.categories) {
      counts[cat] = (counts[cat] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .map(([category, count]) => ({ category, count: Math.round(count * SCALE_FACTOR) }))
    .sort((a, b) => b.count - a.count);
}

function computeDistrictStats(): AnalyticsData["districtStats"] {
  const counts: Record<string, number> = {};
  for (const firm of firms) {
    counts[firm.district] = (counts[firm.district] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([district, firms]) => ({ district, firms: Math.round(firms * SCALE_FACTOR) }))
    .sort((a, b) => b.firms - a.firms)
    .slice(0, 20);
}

function computeTierBreakdown(): AnalyticsData["tierBreakdown"] {
  let basic = 0, premium = 0, business = 0;
  for (const firm of firms) {
    if (firm.tier === "basic") basic++;
    else if (firm.tier === "premium") premium++;
    else business++;
  }
  return [
    { name: "BASIC", value: Math.round(basic * SCALE_FACTOR), color: "#71717a" },
    { name: "PREMIUM", value: Math.round(premium * SCALE_FACTOR), color: "#f59e0b" },
    { name: "BUSINESS", value: Math.round(business * SCALE_FACTOR), color: "#10b981" },
  ];
}

// ── Verify coverage ──────────────────────────────────────────────
function verifyCoverage() {
  const usedCats = new Set<string>();
  const usedDists = new Set<string>();
  for (const firm of firms) {
    for (const cat of firm.categories) usedCats.add(cat);
    usedDists.add(firm.district);
  }
  const missingCats = CATEGORIES.filter((c) => !usedCats.has(c));
  const missingDists = DISTRICTS.filter((d) => !usedDists.has(d));
  if (missingCats.length > 0) console.warn("Missing categories:", missingCats);
  if (missingDists.length > 0) console.warn("Missing districts:", missingDists);
}
verifyCoverage();

// ── KPI Data ─────────────────────────────────────────────────────

const tierData = computeTierBreakdown();

export const kpiData: KpiData[] = [
  {
    label: "Registrované firmy",
    value: TOTAL_FIRMS,
    change: 8.5,
    changeLabel: "oproti min. měsíci",
    format: "number",
  },
  {
    label: "Denní návštěvníci",
    value: 10250,
    change: 15.3,
    changeLabel: "oproti min. měsíci",
    format: "number",
  },
  {
    label: "Registr. zákazníci",
    value: TOTAL_FIRMS,
    change: 4.2,
    changeLabel: "oproti min. měsíci",
    format: "number",
  },
  {
    label: "Hodnocení",
    value: 4.8,
    change: 0.1,
    changeLabel: "oproti min. měsíci",
    format: "rating",
  },
];

// ── Activity Feed ────────────────────────────────────────────────

export const activities: Activity[] = [
  {
    id: "a1",
    type: "firm_added",
    title: "Nová firma v katalogu",
    description: "Vinařství Morava s.r.o. – registrace schválena (PREMIUM)",
    timestamp: "2025-02-10T16:30:00Z",
    icon: "Building2",
  },
  {
    id: "a2",
    type: "firm_upgraded",
    title: "Upgrade na BUSINESS",
    description: "GreenEnergy Solutions a.s. přešla z PREMIUM na BUSINESS tier",
    timestamp: "2025-02-10T14:15:00Z",
    icon: "ArrowUpCircle",
  },
  {
    id: "a3",
    type: "registration_pending",
    title: "Nová registrace čeká na schválení",
    description: "CyberSec Praha a.s. – tier BUSINESS, kategorie: IT & Software",
    timestamp: "2025-02-10T10:15:00Z",
    icon: "UserPlus",
  },
  {
    id: "a4",
    type: "service_completed",
    title: "Služba dokončena",
    description: "3D tisk: Prototyp průmyslového dílu pro ProfiCNC Plzeň",
    timestamp: "2025-02-09T14:00:00Z",
    icon: "CheckCircle2",
  },
  {
    id: "a5",
    type: "milestone",
    title: `Milník: ${TOTAL_FIRMS.toLocaleString("cs-CZ")} firem v katalogu!`,
    description: `Katalog ČeskéProdukty.cz překročil hranici ${Math.floor(TOTAL_FIRMS / 1000) * 1000} registrovaných firem`,
    timestamp: "2025-02-08T09:00:00Z",
    icon: "Trophy",
  },
  {
    id: "a6",
    type: "registration_approved",
    title: "Registrace schválena",
    description: "MetalForm s.r.o. – PREMIUM tier, okres Frýdek-Místek",
    timestamp: "2025-02-07T11:20:00Z",
    icon: "CheckCircle2",
  },
  {
    id: "a7",
    type: "service_completed",
    title: "Služba dokončena",
    description: "Abethandicap: Digitalizace archivů pro DataSys Technologies",
    timestamp: "2025-02-06T16:00:00Z",
    icon: "CheckCircle2",
  },
  {
    id: "a8",
    type: "firm_added",
    title: "Nová firma v katalogu",
    description: "BioKrmiva Morava – BASIC tier, okres Vyškov",
    timestamp: "2025-02-05T10:30:00Z",
    icon: "Building2",
  },
  {
    id: "a9",
    type: "milestone",
    title: "Milník: 10 000 denních návštěvníků",
    description: "Průměrná denní návštěvnost katalogu překročila 10 000 unikátních uživatelů",
    timestamp: "2025-02-04T08:00:00Z",
    icon: "Trophy",
  },
  {
    id: "a10",
    type: "firm_upgraded",
    title: "Upgrade na PREMIUM",
    description: "Pivovar Hrabal přešel z BASIC na PREMIUM tier",
    timestamp: "2025-02-03T14:45:00Z",
    icon: "ArrowUpCircle",
  },
  {
    id: "a11",
    type: "registration_pending",
    title: "5 nových registrací za poslední den",
    description: "Registrace z okresů Praha, Brno, Ostrava, Plzeň a Olomouc",
    timestamp: "2025-02-02T18:00:00Z",
    icon: "UserPlus",
  },
  {
    id: "a12",
    type: "service_completed",
    title: "Marketing: Web dokončen",
    description: "Tvorba prezentačního webu pro Pivovar Hrabal – předáno klientovi",
    timestamp: "2025-02-01T15:30:00Z",
    icon: "CheckCircle2",
  },
];

// ── Analytics Charts Data ────────────────────────────────────────

export const analyticsData: AnalyticsData = {
  visitorStats: [
    { month: "Srp 24", visitors: 6200, pageViews: 28500 },
    { month: "Zář 24", visitors: 7100, pageViews: 32400 },
    { month: "Říj 24", visitors: 7800, pageViews: 35600 },
    { month: "Lis 24", visitors: 8500, pageViews: 39200 },
    { month: "Pro 24", visitors: 9200, pageViews: 42800 },
    { month: "Led 25", visitors: 10250, pageViews: 48600 },
  ],
  tierBreakdown: tierData,
  categoryStats: computeCategoryStats(),
  districtStats: computeDistrictStats(),
};
