"use client";

import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
import Image from "next/image";

interface GalleryItem {
  src: string;
  label: string;
}

const galleryItems: GalleryItem[] = [
  {
    src: "/images/hlavni/OZP-Vsevid-hlavni-strana.jpg",
    label: "Sluzby pro OZP",
  },
  {
    src: "/images/hlavni/natery-termoshield-Vsevid-hlavni-strana.jpg",
    label: "Natery Termoshield",
  },
  {
    src: "/images/hlavni/fotovoltaika-Vsevid-hlavni-strana.jpg",
    label: "Fotovoltaika",
  },
  {
    src: "/images/hlavni/klaun-Brdik-Vsevid-hlavni-strana.jpg",
    label: "Klaun Brdik",
  },
  {
    src: "/images/hlavni/bezbarierovy-dum-Vsevid-hlavni-strana.jpg",
    label: "Bezbarierovy dum",
  },
  {
    src: "/images/hlavni/animace-reklama-Vsevid-hlavni-strana.jpg",
    label: "Animace & Reklama",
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
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export function GallerySection() {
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
            Neco z nabidky
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-default-500 text-lg">
            Prohlednete si ukazky sluzeb a produktu z naseho katalogu.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {galleryItems.map((galleryItem) => (
            <motion.div key={galleryItem.label} variants={item}>
              <Card className="bg-content1 border border-content2 overflow-hidden group">
                <CardBody className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={galleryItem.src}
                      alt={galleryItem.label}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-center">
                      {galleryItem.label}
                    </h3>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
