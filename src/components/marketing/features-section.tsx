"use client";

import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
import {
  Building2,
  Heart,
  Printer,
  Sun,
  Users,
  Store,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Building2,
    title: "Katalog firem",
    description:
      "Přes 300 českých výrobců a poskytovatelů služeb v jednom místě. Vyhledávání podle kategorií, okresů a hodnocení.",
  },
  {
    icon: Heart,
    title: "Abethandicap",
    description:
      "Sociální podnik zaměstnávající osoby se zdravotním postižením. Kompletační práce, digitalizace, etiketování.",
  },
  {
    icon: Printer,
    title: "3D tisk",
    description:
      "Profesionální 3D tisk pro prototypování i malosériovou výrobu. FDM, SLA, SLS technologie.",
  },
  {
    icon: Sun,
    title: "Fotovoltaika",
    description:
      "Katalog dodavatelů fotovoltaických systémů. Solární panely, bateriová úložiště, instalace a servis.",
  },
  {
    icon: Users,
    title: "Podnikatelský klub",
    description:
      "Networking, workshopy a B2B matchmaking pro české podnikatele. Měsíční setkání a vzdělávací akce.",
  },
  {
    icon: Store,
    title: "Satelitní e-shopy",
    description:
      "Vlastní e-shop pro BUSINESS členy. Integrace s katalogem, platební brána, správa objednávek.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Co nabízí ČeskéProdukty.cz?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-default-500 text-lg">
            Kompletní ekosystém pro české výrobce — od katalogu přes služby 3D
            tisku až po podnikatelský networking.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={item}>
              <Card className="bg-content1 border border-content2 h-full">
                <CardBody className="gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-default-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
