"use client";

import { useState } from "react";
import { Button, Card, CardBody, CardFooter, Chip } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  MapPin,
  ArrowRight,
  Sparkles,
  Car,
  Plane,
  Baby,
  Home,
  UtensilsCrossed,
  ShoppingBag,
  Dumbbell,
  Heart,
  Cpu,
  Briefcase,
  GraduationCap,
  Music,
  Stethoscope,
  Accessibility,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Category {
  label: string;
  icon: LucideIcon;
}

const CATEGORIES: Category[] = [
  { label: "Automoto", icon: Car },
  { label: "Cestovani", icon: Plane },
  { label: "Detsky svet", icon: Baby },
  { label: "Dum a zahrada", icon: Home },
  { label: "Gastronomie", icon: UtensilsCrossed },
  { label: "Prodejny", icon: ShoppingBag },
  { label: "Sport & Rekreace", icon: Dumbbell },
  { label: "Svatby od A do Z", icon: Heart },
  { label: "Technologie a prumysl", icon: Cpu },
  { label: "Vse pro firmy", icon: Briefcase },
  { label: "Vzdelavani", icon: GraduationCap },
  { label: "Zabava", icon: Music },
  { label: "Zdravi & krasa", icon: Stethoscope },
  { label: "Zivot bez barier", icon: Accessibility },
];

interface Company {
  name: string;
  description: string;
  image: string;
}

const COMPANIES: Company[] = [
  {
    name: "Abethandicap",
    description:
      "Ucetnictvi, vyroba www stranek nebo 3D tisk za koruny ROD",
    image: "/images/katalog/3D-tisk-ukazka-barev-stojanky-na-mobil-a-zetony-do-kosiku-640x480.jpg",
  },
  {
    name: "Syry z Hane Syrarna ROLS",
    description: "Lze nakupovat za koruny ROD",
    image: "/images/katalog/syrarna-rolls-syry-640x480.jpg",
  },
  {
    name: "Prestavby dodavek Petr Olsar",
    description: "Drevovyroba, prestavby dodavek i eshop",
    image: "/images/katalog/Olsar-stresni-kos-640x480.png",
  },
  {
    name: "Jiri Vacek VOPP",
    description: "Vyroba chemickych boxu a laboratori",
    image: "/images/katalog/logo-Jiri-Vacek-VOPP-640x480.jpg",
  },
  {
    name: "Autoservis RPM garage",
    description: "Vse pro bezstarostnou jizdu",
    image: "/images/katalog/logo-RPM-garage-640x480.jpg",
  },
  {
    name: "Zahrada zivlu",
    description: "Unikatni prostor urceny k relaxaci, seberozvoji i leceni",
    image: "/images/katalog/Zahrada-zivlu-640x480.jpg",
  },
  {
    name: "OKA FLIGHT SERVICES",
    description: "Seznamovaci lety, kurzy letani i sluzby",
    image: "/images/katalog/OKA-flights-services-logo-640x480.jpg",
  },
  {
    name: "Synbiotex",
    description: "Inovativni synbioticke cisteni a hygiena",
    image: "/images/katalog/900x600-SYNBIOTEX-air-640x480.jpg",
  },
  {
    name: "Melivita socialni podnik",
    description: "Melior + Vita = Pro lepsi zivot",
    image: "/images/katalog/Melivita-svacinka-logo-640x480.jpg",
  },
  {
    name: "Abethandicap fotovoltaika",
    description: "Levne a kvalitni elektrarny",
    image: "/images/katalog/fotovoltaika-Vsevid-640x480.jpg",
  },
  {
    name: "EnercaPower BESS",
    description: "Bateriovy Energeticky Ulozny System na Miru",
    image: "/images/katalog/enerca-power-logo-640x480.jpg",
  },
  {
    name: "Bezbarierovy dum Vsevid",
    description: "Bezbarierove bydleni pro vsechny",
    image: "/images/katalog/bezbarierovy-dum-640x480.jpg",
  },
];

interface Location {
  city: string;
  description: string;
}

const LOCATIONS: Location[] = [
  { city: "Praha", description: "Hlavni mesto a sidlo kancelari" },
  { city: "Brno", description: "Moravska metropole a technologicke centrum" },
  { city: "Ostrava", description: "Prumyslove srdce severni Moravy" },
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function KatalogPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Vsechny");

  return (
    <>
      {/* ====== HERO BANNER ====== */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        {/* Background blobs */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-primary/15 blur-[120px]" />
          <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-secondary/10 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Building2 size={32} className="text-primary" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Katalog{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ceskych firem
              </span>{" "}
              a sluzeb
            </h1>
          </motion.div>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg text-default-500 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            Vyrobci a poskytovatele sluzeb s dusi ceskeho lva. Podpora ceskych
            vyrobcu, zvyhodnene ceny pro cleny Abethandicap.
          </motion.p>
        </div>
      </section>

      {/* ====== CATEGORY FILTER ====== */}
      <section className="pb-4">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Chip
              variant={activeCategory === "Vsechny" ? "solid" : "flat"}
              color={activeCategory === "Vsechny" ? "primary" : "default"}
              className="cursor-pointer shrink-0"
              startContent={<Sparkles size={14} />}
              onClick={() => setActiveCategory("Vsechny")}
            >
              Vsechny
            </Chip>
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat.label}
                variant={activeCategory === cat.label ? "solid" : "flat"}
                color={activeCategory === cat.label ? "primary" : "default"}
                className="cursor-pointer shrink-0"
                startContent={<cat.icon size={14} />}
                onClick={() => setActiveCategory(cat.label)}
              >
                {cat.label}
              </Chip>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ====== COMPANIES GRID ====== */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            {COMPANIES.map((company) => (
              <motion.div
                key={company.name}
                variants={cardVariants}
                className="flex flex-col"
              >
                <Card
                  isPressable
                  className="bg-content1 border border-content2 hover:border-primary/40 transition-colors"
                  style={{ flex: "1 1 0%" }}
                >
                  <CardBody className="p-0 flex flex-col">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={company.image}
                        alt={company.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col flex-1 p-5">
                      <h3 className="text-lg font-bold">{company.name}</h3>
                      <p className="mt-2 text-sm text-default-500 leading-relaxed flex-1">
                        {company.description}
                      </p>
                    </div>
                  </CardBody>
                  <CardFooter className="px-5 pb-5 pt-0">
                    <Button
                      size="sm"
                      variant="flat"
                      color="primary"
                      radius="full"
                      endContent={<ArrowRight size={14} />}
                      className="font-semibold"
                    >
                      Zobrazit detail
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ====== GRADIENT DIVIDER ====== */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      {/* ====== LOCATIONS ====== */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Kde nas najdete
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-default-500 text-lg">
              Prave na techto mistech pusobi nasi registrovani vyrobci a
              poskytovatele sluzeb.
            </p>
          </motion.div>

          <motion.div
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {LOCATIONS.map((loc) => (
              <motion.div key={loc.city} variants={cardVariants}>
                <Card className="bg-content1 border border-content2 h-full text-center">
                  <CardBody className="flex flex-col items-center gap-3 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{loc.city}</h3>
                    <p className="text-sm text-default-500">
                      {loc.description}
                    </p>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-content2 bg-content1 px-8 py-14 text-center sm:px-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Decorative blob */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[500px] rounded-full bg-primary/10 blur-[80px]" />
            </div>

            <Building2 size={40} className="mx-auto text-primary" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Zaregistrujte svou firmu
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-default-500 text-lg">
              Prezentace na portalu je bezplatna. Ziskejte viditelnost mezi
              tisici navstevniku a dalsimi ceskymi firmami.
            </p>
            <Button
              as={Link}
              href="/dashboard/registrations"
              color="primary"
              size="lg"
              radius="full"
              endContent={<ArrowRight size={18} />}
              className="mt-8 font-semibold px-10"
            >
              Zdarma registrace
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
