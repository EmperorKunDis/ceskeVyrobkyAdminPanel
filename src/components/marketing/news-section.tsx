"use client";

import { Card, CardBody, Button } from "@heroui/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface NewsItem {
  title: string;
  date: string;
  description: string;
  image: string;
}

const newsItems: NewsItem[] = [
  {
    title: "Vsevid holding hledame kolegy",
    date: "13. rijna 2025",
    description:
      "Hledame nove kolegy do naseho tymu. Nabizime praci v socialnim podniku s moznosti profesniho rustu a smysluplneho zamest nani.",
    image: "/images/aktuality/OZP-Vsevid-hlavni-strana-640x480.jpg",
  },
  {
    title: "Vyrobky 3D tisk",
    date: "4. srpna 2025",
    description:
      "Rozsirujeme nabidku 3D tisku o nove materialy a technologie. Protoypovani, maloseriova vyroba a zakazkove reseni.",
    image: "/images/aktuality/Vyrobky-3D-tisk-640x480.jpg",
  },
  {
    title: "Obnova portalu CeskeProdukty",
    date: "13. cervence 2025",
    description:
      "Portal CeskeProdukty.cz prochazi kompletni modernizaci. Novy design, rychlejsi vyhledavani a lep si uzivatelsky zazitek.",
    image: "/images/aktuality/obnova-portalu-Ceskeprodukty-640x480.jpg",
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

export function NewsSection() {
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
            Novinky
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-default-500 text-lg">
            Posledni aktuality z naseho portalu a socialniho podniku.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {newsItems.map((newsItem) => (
            <motion.div key={newsItem.title} variants={item}>
              <Card className="bg-content1 border border-content2 overflow-hidden h-full">
                <CardBody className="p-0 flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={newsItem.image}
                      alt={newsItem.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-xs text-default-400">
                      {newsItem.date}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold">
                      {newsItem.title}
                    </h3>
                    <p className="mt-2 text-sm text-default-500 leading-relaxed flex-1">
                      {newsItem.description}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button
            as={Link}
            href="/aktuality"
            variant="bordered"
            radius="full"
            endContent={<ArrowRight size={16} />}
            className="font-semibold"
          >
            Vsechny aktuality
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
