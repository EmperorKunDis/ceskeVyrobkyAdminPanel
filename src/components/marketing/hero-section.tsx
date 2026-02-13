"use client";

import { Button } from "@heroui/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";

const stats = [
  { value: "300+", label: "firem v katalogu" },
  { value: "40+", label: "kategorii" },
  { value: "72", label: "okresu CR" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              30 let
            </span>{" "}
            podpory ceskych firem a produktu
          </h1>
        </motion.div>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg text-default-500 sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          Podporujeme kvalitni, domaci a poctive ceske produkty. Socialni podnik
          zamestnavajici osoby se zdravotnim postizenim provozuje nejvetsi
          katalog ceskych firem.
        </motion.p>

        <motion.div
          className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-sm text-default-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        >
          <Button
            as={Link}
            href="/katalog"
            color="primary"
            size="lg"
            radius="full"
            endContent={<ArrowRight size={18} />}
            className="font-semibold px-8"
          >
            Prohlednout katalog
          </Button>
          <Button
            as={Link}
            href="/dashboard/registrations"
            variant="bordered"
            size="lg"
            radius="full"
            startContent={<Building2 size={18} />}
            className="font-semibold px-8"
          >
            Registrovat firmu
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
