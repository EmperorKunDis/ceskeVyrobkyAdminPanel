"use client";

import { useState, useMemo } from "react";
import {
  Tabs,
  Tab,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";
import {
  UserPlus,
  Calendar,
  Globe,
  Building2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { registrations } from "@/lib/mock-data";
import { Registration } from "@/lib/types";
import { REGISTRATION_STATUSES, TIER_LABELS } from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/utils";

const STATUS_TABS = [
  { key: "all", label: "Všechny" },
  { key: "pending", label: "Čekající" },
  { key: "approved", label: "Schválené" },
  { key: "rejected", label: "Zamítnuté" },
] as const;

export default function RegistrationsPage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedRegistration, setSelectedRegistration] =
    useState<Registration | null>(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const filteredRegistrations = useMemo(() => {
    if (activeTab === "all") return registrations;
    return registrations.filter((r) => r.status === activeTab);
  }, [activeTab]);

  const handleOpenRegistration = (registration: Registration) => {
    setSelectedRegistration(registration);
    onOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Registrace</h1>
        <p className="text-default-400 text-sm mt-1">
          Celkem {registrations.length} registrací
        </p>
      </div>

      {/* Tabs */}
      <Tabs
        selectedKey={activeTab}
        onSelectionChange={(key) => setActiveTab(key as string)}
        variant="solid"
        classNames={{
          tabList: "bg-content2",
          cursor: "bg-primary",
        }}
      >
        {STATUS_TABS.map((tab) => (
          <Tab key={tab.key} title={tab.label} />
        ))}
      </Tabs>

      {/* Registration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRegistrations.map((registration, index) => {
          const statusInfo = REGISTRATION_STATUSES[registration.status];
          const tierInfo = TIER_LABELS[registration.tier];
          return (
            <motion.div
              key={registration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col"
            >
              <Card
                isPressable
                onPress={() => handleOpenRegistration(registration)}
                style={{ flex: "1 1 0%" }}
                classNames={{
                  base: "bg-content1 border border-divider hover:border-primary/50 transition-colors",
                }}
              >
                <CardHeader className="flex flex-col items-start gap-2 pb-0 shrink-0">
                  <div className="flex items-start justify-between w-full">
                    <h3 className="text-sm font-bold text-foreground leading-tight line-clamp-1">
                      {registration.firmName}
                    </h3>
                    <Chip
                      size="sm"
                      color={tierInfo.color}
                      variant="flat"
                      className="ml-2 shrink-0"
                    >
                      {tierInfo.label}
                    </Chip>
                  </div>
                </CardHeader>
                <CardBody className="pt-2 space-y-3 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="w-3.5 h-3.5 text-default-400" />
                    <span className="text-default-300">
                      IČO: {registration.ico}
                    </span>
                  </div>

                  <div className="text-sm">
                    <p className="text-default-300">
                      {registration.contactPerson}
                    </p>
                    <p className="text-default-400 text-xs">
                      {registration.email}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 h-7 overflow-hidden">
                    {registration.selectedCategories.slice(0, 2).map((category) => (
                      <Chip
                        key={category}
                        size="sm"
                        variant="flat"
                        color="secondary"
                        classNames={{ base: "text-xs" }}
                      >
                        {category}
                      </Chip>
                    ))}
                    {registration.selectedCategories.length > 2 && (
                      <Chip size="sm" variant="flat" color="default" classNames={{ base: "text-xs" }}>
                        +{registration.selectedCategories.length - 2}
                      </Chip>
                    )}
                  </div>

                  <div className="text-xs text-default-400">
                    {registration.district}
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-divider mt-auto">
                    <div className="flex items-center gap-1.5 text-xs text-default-400">
                      <Calendar className="w-3 h-3" />
                      {formatDate(registration.createdAt)}
                    </div>
                    <Chip size="sm" color={statusInfo.color} variant="flat">
                      {statusInfo.label}
                    </Chip>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredRegistrations.length === 0 && (
        <div className="text-center py-12 text-default-400">
          Žádné registrace v této kategorii.
        </div>
      )}

      {/* Registration Detail Modal */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size="2xl"
        scrollBehavior="inside"
        classNames={{
          base: "bg-content1",
          header: "border-b border-divider",
          footer: "border-t border-divider",
        }}
      >
        <ModalContent>
          {(onClose) =>
            selectedRegistration && (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <UserPlus className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">
                      {selectedRegistration.firmName}
                    </h2>
                  </div>
                  <p className="text-sm text-default-400 ml-8">
                    IČO: {selectedRegistration.ico}
                  </p>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-6">
                    {/* Contact Details */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Kontaktní údaje
                      </h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Kontaktní osoba
                          </span>
                          <span className="text-foreground text-sm font-medium">
                            {selectedRegistration.contactPerson}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            E-mail
                          </span>
                          <span className="text-foreground text-sm font-medium">
                            {selectedRegistration.email}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Telefon
                          </span>
                          <span className="text-foreground text-sm font-medium">
                            {selectedRegistration.phone}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Registration Info */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Registrace
                      </h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Tarif
                          </span>
                          <Chip
                            size="sm"
                            color={
                              TIER_LABELS[selectedRegistration.tier].color
                            }
                            variant="flat"
                          >
                            {TIER_LABELS[selectedRegistration.tier].label}
                          </Chip>
                        </div>
                        <div>
                          <span className="text-default-400 text-sm block mb-2">
                            Kategorie
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedRegistration.selectedCategories.map(
                              (category) => (
                                <Chip
                                  key={category}
                                  size="sm"
                                  variant="flat"
                                  color="secondary"
                                >
                                  {category}
                                </Chip>
                              )
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Okres
                          </span>
                          <span className="text-foreground text-sm font-medium">
                            {selectedRegistration.district}
                          </span>
                        </div>
                        {selectedRegistration.website && (
                          <div className="flex items-center justify-between">
                            <span className="text-default-400 text-sm">
                              Web
                            </span>
                            <div className="flex items-center gap-1.5">
                              <Globe className="w-3.5 h-3.5 text-primary" />
                              <span className="text-primary text-sm">
                                {selectedRegistration.website}
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Datum registrace
                          </span>
                          <span className="text-foreground text-sm font-medium">
                            {formatDateTime(selectedRegistration.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Status */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Status
                      </h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <Chip
                          size="md"
                          color={
                            REGISTRATION_STATUSES[selectedRegistration.status]
                              .color
                          }
                          variant="flat"
                        >
                          {
                            REGISTRATION_STATUSES[selectedRegistration.status]
                              .label
                          }
                        </Chip>
                      </div>
                    </div>

                    {/* Rejection Note */}
                    {selectedRegistration.status === "rejected" &&
                      selectedRegistration.note && (
                        <div className="bg-danger/10 border border-danger/30 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <XCircle className="w-4 h-4 text-danger" />
                            <span className="text-sm font-semibold text-danger">
                              Důvod zamítnutí
                            </span>
                          </div>
                          <p className="text-default-300 text-sm">
                            {selectedRegistration.note}
                          </p>
                        </div>
                      )}
                  </div>
                </ModalBody>
                <ModalFooter>
                  {selectedRegistration.status === "pending" && (
                    <>
                      <Button
                        color="success"
                        variant="flat"
                        startContent={
                          <CheckCircle2 className="w-4 h-4" />
                        }
                      >
                        Schválit
                      </Button>
                      <Button
                        color="danger"
                        variant="flat"
                        startContent={<XCircle className="w-4 h-4" />}
                      >
                        Zamítnout
                      </Button>
                    </>
                  )}
                  <Button color="default" variant="flat" onPress={onClose}>
                    Zavřít
                  </Button>
                </ModalFooter>
              </>
            )
          }
        </ModalContent>
      </Modal>
    </motion.div>
  );
}
