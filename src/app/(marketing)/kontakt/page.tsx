"use client";

import {
  Card,
  CardBody,
  Button,
  Input,
  Textarea,
  Accordion,
  AccordionItem,
} from "@heroui/react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Phone,
  Mail,
  Building2,
  Heart,
  HelpCircle,
  Send,
  MapPin,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface TeamMember {
  name: string;
  role: string;
  phone: string;
  email: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Alena Javůrková",
    role: "Podpora",
    phone: "+420 776 187 197",
    email: "help@ceskeprodukty.cz",
    image: "/images/kontakt/Papezova250.jpg",
  },
  {
    name: "Martin Javůrek",
    role: "Obchodník — 25+ let v obchodu a marketingu",
    phone: "+420 776 099 911",
    email: "javurek@abethandicap.com",
    image: "/images/kontakt/600martinweb-e1682762264602.jpg",
  },
  {
    name: "Petr Kučerák",
    role: "OZP — web + koordinace týmu",
    phone: "+420 123 456 789",
    email: "petr@vsevid.cz",
    image: "/images/kontakt/kontakty-Kucerak-1024x682.jpg",
  },
];

interface GalleryItem {
  src: string;
  label: string;
}

const galleryItems: GalleryItem[] = [
  {
    src: "/images/hlavni/OZP-Vsevid-hlavni-strana.jpg",
    label: "Služby pro OZP",
  },
  {
    src: "/images/hlavni/natery-termoshield-Vsevid-hlavni-strana.jpg",
    label: "Nátěry Termoshield",
  },
  {
    src: "/images/hlavni/fotovoltaika-Vsevid-hlavni-strana.jpg",
    label: "Fotovoltaika",
  },
  {
    src: "/images/hlavni/klaun-Brdik-Vsevid-hlavni-strana.jpg",
    label: "Klaun Brdík",
  },
  {
    src: "/images/hlavni/bezbarierovy-dum-Vsevid-hlavni-strana.jpg",
    label: "Bezbariérový dům",
  },
  {
    src: "/images/hlavni/animace-reklama-Vsevid-hlavni-strana.jpg",
    label: "Animace & Reklama",
  },
];

interface FaqItem {
  title: string;
  content: string;
}

const faqItems: FaqItem[] = [
  {
    title: "Je prezentace na portálu zpoplatněna?",
    content:
      "Prezentace na portálu je bezplatná. Naši pracovníci vám připraví prezentaci zcela zdarma.",
  },
  {
    title: "Jak často se aktualizují informace?",
    content:
      "Informace o firmách se kontrolují minimálně jednou ročně, aby byly vždy aktuální.",
  },
  {
    title: "Jak vás mohu kontaktovat?",
    content:
      "Můžete nás kontaktovat telefonicky na čísle 776 187 197 nebo emailem na info@vsevid.cz. Rádi vám odpovíme na jakékoliv dotazy.",
  },
];

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function KontaktPage() {
  return (
    <>
      {/* ---- Header Section ---- */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-primary/15 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Kontakty
            </h1>
          </motion.div>

          <motion.div
            className="mt-6 flex items-center justify-center gap-3 text-lg text-default-500 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <Phone className="w-5 h-5 text-primary" />
            <span>
              Infolinka:{" "}
              <a
                href="tel:+420776187197"
                className="font-semibold text-primary hover:underline"
              >
                +420 776 187 197
              </a>
            </span>
          </motion.div>
        </div>
      </section>

      {/* ---- Company Info Cards ---- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {/* About Card */}
            <motion.div variants={fadeUp}>
              <Card className="bg-content1 border border-content2 h-full">
                <CardBody className="gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Heart size={24} className="text-primary" />
                  </div>
                  <h2 className="text-xl font-bold">O společnosti</h2>
                  <p className="text-default-500 text-sm leading-relaxed">
                    Vševid holding, Abethandicap — zajišťuje práci osobám se
                    zdravotním znevýhodněním a podporuje české produkty a
                    služby. Jsme sociální podnik s dlouholetou tradicí, který
                    propojuje kvalitní české výrobce s veřejností a aktivně
                    pomáhá lidem se zdravotním postižením najít smysluplné
                    uplatnění.
                  </p>
                </CardBody>
              </Card>
            </motion.div>

            {/* Legal Info Card */}
            <motion.div variants={fadeUp}>
              <Card className="bg-content1 border border-content2 h-full">
                <CardBody className="gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 size={24} className="text-primary" />
                  </div>
                  <h2 className="text-xl font-bold">Právní údaje</h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 w-4 h-4 shrink-0 text-primary" />
                      <div>
                        <span className="text-default-400">Sídlo: </span>
                        <span className="font-medium">
                          Lannova 8, 110 00 Praha 1
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4" />
                      <div>
                        <span className="text-default-400">IČO: </span>
                        <span className="font-medium">04559649</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4" />
                      <div>
                        <span className="text-default-400">DIČ: </span>
                        <span className="font-medium">CZ04559649</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4" />
                      <div>
                        <span className="text-default-400">
                          Datová schránka:{" "}
                        </span>
                        <span className="font-medium">af5bz2t</span>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---- Team Section ---- */}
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
              Náš tým
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-default-500 text-lg">
              Poznáte lidi, kteří stojí za projektem ČeskéProdukty.cz
            </p>
          </motion.div>

          <motion.div
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {teamMembers.map((member) => (
              <motion.div key={member.name} variants={fadeUp}>
                <Card className="bg-content1 border border-content2 h-full">
                  <CardBody className="flex flex-col items-center gap-4 p-6">
                    {/* Avatar */}
                    <div className="relative w-24 h-24 overflow-hidden rounded-full border-2 border-primary/30">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>

                    {/* Name & Role */}
                    <div className="text-center">
                      <h3 className="text-lg font-bold">{member.name}</h3>
                      <p className="text-sm text-default-400">{member.role}</p>
                    </div>

                    {/* Contact links */}
                    <div className="flex flex-col gap-2 w-full mt-auto">
                      <a
                        href={`tel:${member.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-2 text-sm text-default-500 hover:text-primary transition-colors"
                      >
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>{member.phone}</span>
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2 text-sm text-default-500 hover:text-primary transition-colors"
                      >
                        <Mail className="w-4 h-4 shrink-0" />
                        <span>{member.email}</span>
                      </a>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---- FAQ Section ---- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Často kladené dotazy
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-default-500 text-lg">
              Odpovědi na nejčastější otázky ohledně našich služeb
            </p>
          </motion.div>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion
              variant="bordered"
              selectionMode="multiple"
              className="gap-4"
            >
              {faqItems.map((faq, index) => (
                <AccordionItem
                  key={index}
                  aria-label={faq.title}
                  title={faq.title}
                  startContent={
                    <HelpCircle className="w-5 h-5 text-primary" />
                  }
                  classNames={{
                    title: "text-sm font-semibold",
                    content: "text-default-500 text-sm pb-4",
                  }}
                >
                  {faq.content}
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ---- Contact Form Section ---- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Napište nám
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-default-500 text-lg">
              Máte dotaz nebo návrh? Neváhejte nás kontaktovat.
            </p>
          </motion.div>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-content1 border border-content2">
              <CardBody className="gap-6 p-6">
                <Input
                  label="Jméno"
                  placeholder="Vaše jméno"
                  variant="bordered"
                  classNames={{
                    inputWrapper: "border-content2",
                  }}
                />
                <Input
                  label="E-mail"
                  placeholder="vas@email.cz"
                  type="email"
                  variant="bordered"
                  classNames={{
                    inputWrapper: "border-content2",
                  }}
                />
                <Textarea
                  label="Zpráva"
                  placeholder="Napište svou zprávu..."
                  minRows={6}
                  variant="bordered"
                  classNames={{
                    inputWrapper: "border-content2",
                  }}
                />
                <Button
                  color="primary"
                  size="lg"
                  radius="full"
                  endContent={<Send size={18} />}
                  className="font-semibold"
                >
                  Odeslat zprávu
                </Button>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ---- Gallery Section ---- */}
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
              Něco z nabídky
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-default-500 text-lg">
              Prohlédněte si ukázky služeb a produktů z našeho katalogu.
            </p>
          </motion.div>

          <motion.div
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {galleryItems.map((galleryItem) => (
              <motion.div key={galleryItem.label} variants={scaleIn}>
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
    </>
  );
}
