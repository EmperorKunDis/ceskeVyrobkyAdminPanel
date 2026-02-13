"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardBody,
  Button,
  Chip,
  Select,
  SelectItem,
} from "@heroui/react";
import { motion } from "framer-motion";
import { ShoppingBag, ShoppingCart, Heart, Tag } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  salePrice: number | null;
  image: string;
}

const products: Product[] = [
  { id: 1, name: "BASIC Prezentace firmy zdarma", price: 0, salePrice: null, image: "/images/eshop/registrace-zdarma-600x400.jpg" },
  { id: 2, name: "Káva s příběhem do firem", price: 0, salePrice: null, image: "/images/eshop/Mountain-Gorilla-coffee-600x400.jpg" },
  { id: 3, name: "Reklamní pilníček na nehty Abethandicap", price: 85, salePrice: 55, image: "/images/eshop/reklamni-pilnicky-na-nehty-600x400.jpg" },
  { id: 4, name: "Reklamní stojánek na mobilní telefon 3D tisk", price: 100, salePrice: 70, image: "/images/eshop/3D-tisk-stojanek-na-telefon-ceskeprodukty-600x400.jpg" },
  { id: 5, name: "Podpořte OZP pracovníky — prezentace firmy", price: 100, salePrice: null, image: "/images/eshop/PREMIUM-podporte-OZP-600x400.jpg" },
  { id: 6, name: "IRISA kreativní sada", price: 278, salePrice: null, image: "/images/eshop/IRISA-tvoriva-sada-600x400.jpg" },
  { id: 7, name: "Pouzdro na peněžní svatební dar Okamih laser", price: 303, salePrice: null, image: "/images/eshop/auto-obal-na-financni-dar-Okamih-600x400.jpg" },
  { id: 8, name: "Synbiotex Air clean", price: 369, salePrice: null, image: "/images/eshop/Synbiotex-Air-clean-rozprasovac-600x400.jpg" },
  { id: 9, name: "Dárkový degustační balíček kávy espresso směs", price: 550, salePrice: null, image: "/images/eshop/Mountain-Gorilla-coffee-set-600x400.jpg" },
  { id: 10, name: "PLA Tasty Pack", price: 999, salePrice: 699, image: "/images/eshop/Filament-PM-sada-barev-600x400.jpg" },
  { id: 11, name: "Kompatibilní toner HP W2410A — 216A s ČIPEM", price: 1400, salePrice: 785, image: "/images/eshop/naplne-do-tiskarny-Vsevid-900x600-1-600x400.png" },
  { id: 12, name: "Vyšehradská jízda úniková hra", price: 1090, salePrice: null, image: "/images/eshop/unikova-hra-Vysehradska-jizda-600x400.jpg" },
  { id: 13, name: "Logo vaší společnosti ze dřeva Okamih frézování", price: 2100, salePrice: null, image: "/images/eshop/logo-firmy-ze-dreva-Okamih-600x400.jpg" },
  { id: 14, name: "BRAIN BALANCE péče o mozek bez stimulantů", price: 2990, salePrice: null, image: "/images/eshop/brain-balance-Serum-600x400.jpg" },
  { id: 15, name: "www stránky i s eshopem za 5.000 Kč", price: 5000, salePrice: null, image: "/images/eshop/www-stranky-s-eshopem-600x400.jpg" },
  { id: 16, name: "Biotex čistič do potravinářského průmyslu koncentrát", price: 6950, salePrice: null, image: "/images/eshop/Biotex-600x400.jpg" },
];

type SortKey = "price-asc" | "price-desc" | "newest";

const sortOptions = [
  { key: "price-asc", label: "Nejlevnější" },
  { key: "price-desc", label: "Nejdražší" },
  { key: "newest", label: "Nejnovější" },
];

const formatPrice = (price: number): string => {
  if (price === 0) return "Zdarma";
  return `${price.toLocaleString("cs-CZ")} Kč`;
};

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export default function ObchodPage() {
  const [sortKey, setSortKey] = useState<SortKey>("price-asc");

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    switch (sortKey) {
      case "price-asc":
        return copy.sort((a, b) => {
          const priceA = a.salePrice ?? a.price;
          const priceB = b.salePrice ?? b.price;
          return priceA - priceB;
        });
      case "price-desc":
        return copy.sort((a, b) => {
          const priceA = a.salePrice ?? a.price;
          const priceB = b.salePrice ?? b.price;
          return priceB - priceA;
        });
      case "newest":
        return copy.reverse();
      default:
        return copy;
    }
  }, [sortKey]);

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-primary/15 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-6xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <ShoppingBag size={28} className="text-primary" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Obchod
              </span>{" "}
              Abethandicap
            </h1>
          </motion.div>

          <motion.p
            className="mx-auto mt-4 max-w-2xl text-base text-default-500 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            Výrobky zdravotně postižených pracovníků a partnerů klubu
            Abethandicap. Z každého nákupu pomáháte dál.
          </motion.p>
        </div>
      </section>

      {/* Sort / Filter Bar */}
      <section className="mx-auto max-w-6xl px-6 pb-6">
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm text-default-400">
            Zobrazeno{" "}
            <span className="font-semibold text-foreground">
              {sortedProducts.length}
            </span>{" "}
            produktů
          </p>

          <Select
            aria-label="Řazení produktů"
            selectedKeys={[sortKey]}
            onSelectionChange={(keys) => {
              const val = Array.from(keys)[0] as SortKey;
              if (val) setSortKey(val);
            }}
            className="w-full sm:w-48"
            size="sm"
            variant="bordered"
            classNames={{
              trigger: "bg-content1 border-content2",
            }}
          >
            {sortOptions.map((opt) => (
              <SelectItem key={opt.key}>{opt.label}</SelectItem>
            ))}
          </Select>
        </motion.div>
      </section>

      {/* Products Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {sortedProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={item}
              className="flex flex-col"
            >
              <Card
                style={{ flex: "1 1 0%" }}
                classNames={{
                  base: "bg-content1 border border-divider hover:border-primary/50 transition-colors",
                }}
              >
                {/* Product Image */}
                <div className="relative h-44 w-full overflow-hidden shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  {product.salePrice != null && (
                    <div className="absolute top-2.5 right-2.5">
                      <Chip
                        size="sm"
                        color="danger"
                        variant="solid"
                        startContent={<Tag size={12} />}
                      >
                        SLEVA
                      </Chip>
                    </div>
                  )}
                </div>

                <CardBody className="flex flex-col gap-3 flex-1">
                  {/* Product Name */}
                  <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-snug">
                    {product.name}
                  </h3>

                  {/* Price Display */}
                  <div className="flex items-center gap-2 mt-auto">
                    {product.salePrice != null ? (
                      <>
                        <span className="text-xs text-default-400 line-through">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-sm font-bold text-danger">
                          {formatPrice(product.salePrice)}
                        </span>
                      </>
                    ) : product.price === 0 ? (
                      <span className="text-sm font-bold text-success">
                        {formatPrice(product.price)}
                      </span>
                    ) : (
                      <span className="text-sm font-bold text-foreground">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    color="primary"
                    variant="flat"
                    size="sm"
                    fullWidth
                    startContent={<ShoppingCart size={16} />}
                    className="font-semibold"
                  >
                    Do košíku
                  </Button>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Info Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card classNames={{ base: "bg-primary/5 border border-primary/20" }}>
            <CardBody className="flex flex-col sm:flex-row items-center gap-4 p-6 text-center sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-danger/10">
                <Heart size={24} className="text-danger" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">
                  Nákupem v obchodě Abethandicap podporujete zaměstnávání osob
                  se zdravotním postižením
                </p>
                <p className="text-xs text-default-400 mt-1">
                  Každý nákup přispívá k tvorbě pracovních míst pro osoby se
                  zdravotním postižením.
                </p>
              </div>
              <Button
                as={Link}
                href="/kontakt"
                color="primary"
                variant="bordered"
                radius="full"
                size="sm"
                className="font-semibold shrink-0"
              >
                Kontaktujte nás
              </Button>
            </CardBody>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}
