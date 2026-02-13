"use client";

import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
import { Heart, Users, Award } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface AboutCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const aboutCards: AboutCard[] = [
  {
    icon: Heart,
    title: "Socialni podnik",
    description:
      "Zamestnavame osoby se zdravotnim postizenim (OZP). Kompletacni prace, digitalizace, etiketovani a dalsi cinnosti provadene pracovniky Abethandicap.",
  },
  {
    icon: Users,
    title: "Klub Abethandicap",
    description:
      "Clenove klubu Abethandicap maji pristup k vyhodnym cenam, slevm a specialnim nabidkam od nasich partnerskych firem.",
  },
  {
    icon: Award,
    title: "30 let zkusenosti",
    description:
      "Tri desetileti tradice v podpore ceskych firem a produktu. Provozujeme iniciativu CeskeProdukty.cz a aktivne pomahame domacim vyrobcum.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function AboutSection() {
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
            O nas
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-default-500 text-lg">
            Jsme socialni podnik s 30letou historii podpory zamestnavani lidi se
            zdravotnim postizenim. Provozujeme iniciativu CeskeProdukty.cz a
            klub Abethandicap. Z kazdeho nakupu pomahate dal.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {aboutCards.map((card) => (
            <motion.div key={card.title} variants={item}>
              <Card className="bg-content1 border border-content2 h-full">
                <CardBody className="gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <card.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{card.title}</h3>
                  <p className="text-default-500 text-sm leading-relaxed">
                    {card.description}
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
