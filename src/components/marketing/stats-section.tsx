"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "300+", label: "firem v katalogu" },
  { value: "40+", label: "kategorií" },
  { value: "72", label: "okresů ČR" },
];

export function StatsSection() {
  return (
    <section className="bg-content1 py-12">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          className="flex flex-wrap items-center justify-center gap-12 sm:gap-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-foreground sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-default-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
