"use client";

import { useState } from "react";
import {
  Card,
  CardBody,
  Chip,
  Button,
  Input,
} from "@heroui/react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  ArrowRight,
  Building2,
  Facebook,
  Instagram,
  Mail,
} from "lucide-react";

interface Article {
  title: string;
  date: string;
  categories: string[];
  description: string;
  image: string;
}

const articles: Article[] = [
  {
    title: "Vsevid holding hledame kolegy",
    date: "13. rijna 2025",
    categories: ["Aktuality"],
    description:
      "Spolecnost Vsevid holding, ktera provozuje podnikatelsky klub, rozsiruje svuj tym a hleda nove kolegy. Hledame obchodni reprezentanty.",
    image: "/images/aktuality/OZP-Vsevid-hlavni-strana-640x480.jpg",
  },
  {
    title: "Vyrobky 3D tisk",
    date: "4. srpna 2025",
    categories: ["Aktuality", "Ceske vyrobky"],
    description:
      "Nasi zdravotne postizeni pracovnici tvori vyrobky formou 3D tisk. Vyrobi Vam reklamni predmety, krasne modely aut, ale i vse pro bezny zivot.",
    image: "/images/aktuality/Vyrobky-3D-tisk-640x480.jpg",
  },
  {
    title: "Obnova portalu CeskeProdukty",
    date: "13. cervence 2025",
    categories: ["Nezaraditelne"],
    description:
      "Na zacatku roku 2025 zacala obnova portalu CeskeProdukty. Chceme lidem a firmam ukazat, jak usetrit, ale presto kupovat kvalitni veci.",
    image: "/images/aktuality/obnova-portalu-Ceskeprodukty-640x480.jpg",
  },
  {
    title: "Bezpecnostni kryt na 3D tiskarnu",
    date: "14. cervna 2025",
    categories: ["Aktuality", "Ceske vyrobky"],
    description:
      "Radi vam predstavujeme bezpecnostni kryt na 3D tiskarnu. Vyrobili jsme ho v celoplastovem provedeni ve spolupraci se spolecnosti VOPP.",
    image:
      "/images/aktuality/kryt-na-3D-tiskarnu-Ceske-produkty-prispevek-640x480.jpg",
  },
  {
    title: "Dorty pro detske domovy",
    date: "1. kvetna 2025",
    categories: ["Aktuality", "Nase akce"],
    description:
      "1.6.2023 zacne nabor novych cukraren do nasi akce, diky ktere chceme osladit zivot detem v detskych domovech.",
    image: "/images/aktuality/Dorty-pro-detske-domovy-foto-DD-640x480.jpg",
  },
  {
    title: "Sidlo Vsevid holding",
    date: "1. ledna 2025",
    categories: ["Aktuality"],
    description:
      "Oficialni sidlo spolecnosti Vsevid holding najdete v Praze na nabrezi Vltavy. Postupne se spolecnost snazi vytvorit po cele CR sve pobocky.",
    image: "/images/aktuality/Sidlo-firmy-Vsevid-640x480.jpg",
  },
];

interface SidebarCompany {
  name: string;
  description: string;
}

const sidebarCompanies: SidebarCompany[] = [
  {
    name: "Abethandicap",
    description: "Ucetnictvi, www stranky, 3D tisk za koruny ROD",
  },
  {
    name: "Syry z Hane Syrarna ROLS",
    description: "Nakupovat za koruny ROD",
  },
  {
    name: "Prestavby dodavek Petr Olsar",
    description: "Drevovyroba, prestavby dodavek, eshop",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const sidebarVariants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export default function AktualityPage() {
  const [email, setEmail] = useState("");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Page Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Aktuality
          </h1>
          <p className="mt-3 text-lg text-default-500">
            Aktualni clanky o nasi cinnosti a novych projektech
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content — Articles */}
          <motion.div
            className="flex-1 lg:w-2/3 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {articles.map((article) => (
              <motion.div key={article.title} variants={itemVariants}>
                <Card className="bg-content1 border border-divider overflow-hidden">
                  <CardBody className="p-0">
                    <div className="flex flex-col md:flex-row">
                      {/* Image */}
                      <div className="relative w-full md:w-72 shrink-0 h-56 overflow-hidden">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 288px"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col justify-between flex-1">
                        <div>
                          {/* Categories */}
                          <div className="flex flex-wrap gap-2 mb-2">
                            {article.categories.map((cat) => (
                              <Chip
                                key={cat}
                                size="sm"
                                variant="flat"
                                color="secondary"
                                classNames={{
                                  base: "h-6",
                                  content: "text-xs font-medium",
                                }}
                              >
                                {cat}
                              </Chip>
                            ))}
                          </div>

                          {/* Date */}
                          <div className="flex items-center gap-1.5 mb-2">
                            <Calendar className="w-3.5 h-3.5 text-default-400" />
                            <span className="text-xs text-default-400">
                              {article.date}
                            </span>
                          </div>

                          {/* Title */}
                          <h2 className="text-lg font-bold leading-snug">
                            {article.title}
                          </h2>

                          {/* Description */}
                          <p className="mt-2 text-sm text-default-400 leading-relaxed line-clamp-3">
                            {article.description}
                          </p>
                        </div>

                        {/* Read more */}
                        <div className="mt-4">
                          <Button
                            variant="light"
                            color="primary"
                            size="sm"
                            endContent={<ArrowRight size={14} />}
                            className="font-semibold px-0 min-w-0"
                          >
                            Cist vice
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Sidebar */}
          <motion.aside
            className="w-full lg:w-80 shrink-0 space-y-6"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
            }}
          >
            {/* Posledni firmy */}
            <motion.div variants={sidebarVariants}>
              <Card className="bg-content1 border border-divider">
                <CardBody className="p-5">
                  <h3 className="text-base font-bold mb-4 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    Posledni firmy
                  </h3>
                  <div className="space-y-4">
                    {sidebarCompanies.map((company) => (
                      <Link
                        key={company.name}
                        href="/katalog"
                        className="block group"
                      >
                        <Card className="bg-content2/50 border border-divider hover:border-primary/40 transition-colors">
                          <CardBody className="p-3">
                            <p className="font-semibold text-sm group-hover:text-primary transition-colors">
                              {company.name}
                            </p>
                            <p className="text-xs text-default-400 mt-1">
                              {company.description}
                            </p>
                          </CardBody>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Socialni site */}
            <motion.div variants={sidebarVariants}>
              <Card className="bg-content1 border border-divider">
                <CardBody className="p-5">
                  <h3 className="text-base font-bold mb-4">Sledujte nas</h3>
                  <div className="flex flex-col gap-3">
                    <Button
                      as="a"
                      href="https://facebook.com/ceskeproduktycz"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="flat"
                      color="primary"
                      startContent={<Facebook size={18} />}
                      className="justify-start font-medium"
                    >
                      Facebook
                    </Button>
                    <Button
                      as="a"
                      href="https://instagram.com/ceskeproduktycz"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="flat"
                      color="secondary"
                      startContent={<Instagram size={18} />}
                      className="justify-start font-medium"
                    >
                      Instagram
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={sidebarVariants}>
              <Card className="bg-content1 border border-divider">
                <CardBody className="p-5">
                  <h3 className="text-base font-bold mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary" />
                    Odebirejte novinky
                  </h3>
                  <p className="text-sm text-default-400 mb-4">
                    Zadejte svuj e-mail a budete prvni, kdo se dozvi o novinkach
                    a akcich.
                  </p>
                  <div className="flex flex-col gap-3">
                    <Input
                      type="email"
                      placeholder="vas@email.cz"
                      variant="bordered"
                      size="sm"
                      value={email}
                      onValueChange={setEmail}
                      classNames={{
                        inputWrapper: "border-divider",
                      }}
                    />
                    <Button
                      color="primary"
                      size="sm"
                      className="font-semibold"
                      isDisabled={!email}
                    >
                      Odebirat
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
