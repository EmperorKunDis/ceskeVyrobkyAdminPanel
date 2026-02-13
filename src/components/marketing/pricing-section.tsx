"use client";

import { Button, Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { PRICING_TIERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PricingSection() {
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
            Cenové plány
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-default-500 text-lg">
            Vyberte si plán, který nejlépe odpovídá potřebám vašeho podnikání.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.03 }}
            >
              <Card
                className={cn(
                  "h-full bg-content1",
                  tier.highlighted
                    ? "border-2 border-primary shadow-lg shadow-primary/20"
                    : "border border-content2"
                )}
              >
                <CardHeader className="flex flex-col items-start gap-2 pb-0 px-6 pt-6">
                  {tier.highlighted && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      Nejoblíbenější
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{tier.name}</h3>
                  <p className="text-sm text-default-500">{tier.description}</p>
                </CardHeader>

                <CardBody className="px-6 py-6">
                  <div className="mb-6">
                    <span className="text-3xl font-extrabold">{tier.price}</span>
                    <span className="ml-2 text-default-400 text-sm">
                      / {tier.priceNote}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          size={18}
                          className="mt-0.5 flex-shrink-0 text-primary"
                        />
                        <span className="text-sm text-default-600">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardBody>

                <CardFooter className="px-6 pb-6">
                  <Button
                    as={Link}
                    href="/dashboard"
                    color={tier.highlighted ? "primary" : "default"}
                    variant={tier.highlighted ? "solid" : "bordered"}
                    radius="full"
                    fullWidth
                    className="font-semibold"
                  >
                    {tier.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
