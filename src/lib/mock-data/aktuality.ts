import type { NewsArticle, TeamMember } from "../types";

export const newsArticles: NewsArticle[] = [
  {
    id: "news-1",
    title: "ČeskéProdukty.cz spouští novou sekci pro sociální podniky",
    excerpt:
      "Katalog českých firem rozšiřuje svou nabídku o speciální sekci zaměřenou na sociální podniky a chráněné dílny. Cílem je podpořit zaměstnanost osob se zdravotním postižením.",
    body: "ČeskéProdukty.cz spouští novou sekci pro sociální podniky\n\nKatalog českých firem rozšiřuje svou nabídku o speciální sekci zaměřenou na sociální podniky a chráněné dílny. Cílem je podpořit zaměstnanost osob se zdravotním postižením a zvýšit viditelnost firem, které se věnují společensky odpovědnému podnikání.\n\nNová sekce nabídne:\n- Speciální označení sociálních podniků v katalogu\n- Filtrování podle typu sociálního podniku\n- Propojení s databází MPSV\n- Možnost prezentace výrobků z chráněných dílen\n\nTato iniciativa navazuje na poslání společnosti Vševid holding s.r.o., která je sama sociálním podnikem zaměstnávajícím osoby se zdravotním postižením.\n\n\"Věříme, že propojení sociálních podniků s běžným trhem je klíčové pro jejich udržitelnost,\" říká Martin Švanda, zakladatel projektu.",
    imageUrl: "/images/aktuality/OZP-Vsevid-hlavni-strana-640x480.jpg",
    author: "Martin Švanda",
    status: "published",
    publishedAt: "2025-01-15T10:00:00Z",
    createdAt: "2025-01-14T08:30:00Z",
    tags: ["sociální podnik", "OZP", "katalog", "novinka"],
  },
  {
    id: "news-2",
    title: "3D tisk na zakázku: Nová služba pro firmy v katalogu",
    excerpt:
      "Představujeme službu 3D tisku na zakázku pro všechny registrované firmy. Od prototypů po malé série, vše vyrobeno v České republice.",
    body: "3D tisk na zakázku: Nová služba pro firmy v katalogu\n\nPředstavujeme službu 3D tisku na zakázku pro všechny registrované firmy v katalogu ČeskéProdukty.cz. Služba pokrývá celý proces od návrhu přes prototypování až po výrobu malých sérií.\n\nCo nabízíme:\n- FDM a SLA tisk\n- Materiály: PLA, PETG, ABS, pryskyřice\n- Maximální rozměry 300x300x400 mm\n- Dokončovací operace (broušení, lakování, barvení)\n- Expresní dodání do 48 hodin\n\nSlužba je dostupná pro firmy s tarifem PREMIUM a BUSINESS za zvýhodněné ceny. Firmy s tarifem BASIC mohou službu využít za standardní ceník.\n\nPro objednávku stačí nahrát 3D model ve formátu STL nebo STEP a my vám do 24 hodin zašleme cenovou nabídku.",
    imageUrl: "/images/aktuality/Vyrobky-3D-tisk-640x480.jpg",
    author: "Martin Švanda",
    status: "published",
    publishedAt: "2025-01-10T14:00:00Z",
    createdAt: "2025-01-09T11:00:00Z",
    tags: ["3D tisk", "služby", "výroba", "prototypy"],
  },
  {
    id: "news-3",
    title: "Podnikatelský klub: Připravujeme jarní networking event",
    excerpt:
      "V březnu 2025 se uskuteční první velký networking event Podnikatelského klubu ČeskéProdukty.cz. Přijďte navázat nové obchodní kontakty.",
    body: "Podnikatelský klub: Připravujeme jarní networking event\n\nV březnu 2025 se uskuteční první velký networking event Podnikatelského klubu ČeskéProdukty.cz. Akce je určena pro všechny české výrobce a podnikatele, kteří chtějí navázat nové obchodní kontakty a sdílet zkušenosti.\n\nProgram:\n- 09:00 - Registrace a ranní káva\n- 09:30 - Keynote: Budoucnost české výroby\n- 10:30 - Panel: Jak uspět na domácím trhu\n- 12:00 - Networking oběd\n- 13:30 - Workshop: Digitalizace výrobních procesů\n- 15:00 - Speed networking session\n- 16:30 - Závěrečný drink\n\nMísto konání bude upřesněno. Kapacita je omezena na 100 účastníků. Pro členy Podnikatelského klubu je účast zdarma, ostatní účastníci zaplatí vstupné 500 Kč.\n\nRegistrace bude otevřena od 1. února 2025.",
    imageUrl: "/images/aktuality/Sidlo-firmy-Vsevid-640x480.jpg",
    author: "Martin Švanda",
    status: "draft",
    createdAt: "2025-01-20T09:15:00Z",
    tags: ["podnikatelský klub", "networking", "event", "B2B"],
  },
  {
    id: "news-4",
    title: "Katalog překonal hranici 500 registrovaných firem",
    excerpt:
      "Skvělá zpráva! Náš katalog českých výrobců a podnikatelů dosáhl milníku 500 registrovaných firem z celé České republiky.",
    body: "Katalog překonal hranici 500 registrovaných firem\n\nSkvělá zpráva! Náš katalog českých výrobců a podnikatelů dosáhl milníku 500 registrovaných firem z celé České republiky.\n\nStatistiky:\n- 500+ registrovaných firem\n- 42 kategorií\n- Zastoupení ze všech 14 krajů\n- 65 % firem má aktivní webové stránky\n- 30 % firem využívá tarif PREMIUM nebo BUSINESS\n\nNejvíce zastoupené kategorie:\n1. Potraviny & Nápoje (78 firem)\n2. Stavebnictví & Řemesla (65 firem)\n3. IT & Software (52 firem)\n4. Strojírenství & CNC (48 firem)\n5. Zdraví & Kosmetika (41 firem)\n\nDěkujeme všem firmám za důvěru a těšíme se na další spolupráci!",
    imageUrl: "/images/aktuality/obnova-portalu-Ceskeprodukty-640x480.jpg",
    author: "Martin Švanda",
    status: "published",
    publishedAt: "2024-12-20T12:00:00Z",
    createdAt: "2024-12-19T16:45:00Z",
    tags: ["milník", "katalog", "statistiky", "růst"],
  },
  {
    id: "news-5",
    title: "Abethandicap: Rozšiřujeme služby pro zaměstnavatele OZP",
    excerpt:
      "Projekt Abethandicap nabízí nové poradenské služby pro firmy, které zaměstnávají nebo plánují zaměstnat osoby se zdravotním postižením.",
    body: "Abethandicap: Rozšiřujeme služby pro zaměstnavatele OZP\n\nProjekt Abethandicap nabízí nové poradenské služby pro firmy, které zaměstnávají nebo plánují zaměstnat osoby se zdravotním postižením (OZP).\n\nNové služby zahrnují:\n- Poradenství při zřizování chráněných pracovních míst\n- Audit pracovního prostředí pro bezbariérovost\n- Školení zaměstnanců a managementu\n- Právní poradenství k příspěvkům a dotacím\n- Zprostředkování kvalifikovaných kandidátů s OZP\n\nVšechny služby jsou poskytovány zkušenými specialisty s praxí v oblasti sociálního podnikání. Pro firmy zaměstnávající více než 25 zaměstnanců nabízíme první konzultaci zdarma.\n\nKontaktujte nás pro individuální nabídku na info@abethandicap.cz.",
    imageUrl: "/images/katalog/bezbarierovy-dum-640x480.jpg",
    author: "Martin Švanda",
    status: "published",
    publishedAt: "2024-12-05T09:00:00Z",
    createdAt: "2024-12-04T14:20:00Z",
    tags: ["abethandicap", "OZP", "zaměstnanost", "poradenství"],
  },
  {
    id: "news-6",
    title: "Připravujeme satelitní e-shopy pro české výrobce",
    excerpt:
      "Nová funkce katalogu umožní firmám s tarifem BUSINESS provozovat vlastní satelitní e-shop přímo na platformě ČeskéProdukty.cz.",
    body: "Připravujeme satelitní e-shopy pro české výrobce\n\nNová funkce katalogu umožní firmám s tarifem BUSINESS provozovat vlastní satelitní e-shop přímo na platformě ČeskéProdukty.cz. E-shop bude plně integrován s profilem firmy v katalogu.\n\nFunkce satelitního e-shopu:\n- Vlastní subdoména (firma.ceskeprodukty.cz)\n- Správa produktů a kategorií\n- Integrace platebních bran (GoPay, Comgate)\n- Automatické generování faktur\n- Propojení s Heureka.cz a Zbozi.cz\n- Responzivní design optimalizovaný pro mobily\n- SEO optimalizace\n\nSpuštění je plánováno na Q2 2025. Firmy se zájmem se mohou přihlásit do beta programu na naší stránce.\n\nCena satelitního e-shopu je zahrnuta v tarifu BUSINESS (4 900 Kč / měsíc).",
    imageUrl: "/images/eshop/www-stranky-s-eshopem-600x400.jpg",
    author: "Martin Švanda",
    status: "archived",
    publishedAt: "2024-11-15T10:30:00Z",
    createdAt: "2024-11-14T13:00:00Z",
    tags: ["e-shop", "BUSINESS", "nová funkce", "e-commerce"],
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "tm-1",
    name: "Martin Švanda",
    role: "CEO & Zakladatel",
    phone: "+420 777 123 456",
    email: "martin.svanda@ceskeprodukty.cz",
    photoUrl: "/images/kontakt/600martinweb-e1682762264602.jpg",
    bio: "Zakladatel projektu ČeskéProdukty.cz a CEO společnosti Vševid holding s.r.o. Vizionář se zaměřením na podporu českého podnikání a sociálního podnikání. Řídí strategický rozvoj platformy a navazuje partnerství s klíčovými institucemi.",
  },
  {
    id: "tm-2",
    name: "Jana Nováková",
    role: "Obchodní manažerka",
    phone: "+420 608 234 567",
    email: "jana.novakova@ceskeprodukty.cz",
    photoUrl: "/images/kontakt/kontakty-Kucerak-1024x682.jpg",
    bio: "Zodpovídá za akvizici nových firem do katalogu a péči o stávající klienty. Specializuje se na B2B komunikaci a budování dlouhodobých obchodních vztahů. Má více než 10 let zkušeností v obchodě.",
  },
  {
    id: "tm-3",
    name: "Petr Dvořák",
    role: "Technický ředitel",
    phone: "+420 739 345 678",
    email: "petr.dvorak@ceskeprodukty.cz",
    photoUrl: "/images/kontakt/Papezova250.jpg",
    bio: "Zodpovídá za vývoj a údržbu celé platformy ČeskéProdukty.cz. Specialista na webové technologie, databáze a cloudovou infrastrukturu. Vede tým vývojářů a zajišťuje bezproblémový chod všech služeb.",
  },
];
