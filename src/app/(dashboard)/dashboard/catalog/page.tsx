"use client";

import { useState, useMemo } from "react";
import {
  Input,
  Select,
  SelectItem,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Pagination,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { Search, Eye, Globe, Star } from "lucide-react";
import { motion } from "framer-motion";
import { firms, getFirmsPage, TOTAL_FIRMS } from "@/lib/mock-data";
import { Firm } from "@/lib/types";
import { CATEGORIES, DISTRICTS, TIER_LABELS } from "@/lib/constants";
import { formatDate, formatNumber } from "@/lib/utils";

const PAGE_SIZE = 100;

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [districtFilter, setDistrictFilter] = useState("");
  const [tierFilter, setTierFilter] = useState("");
  const [page, setPage] = useState(1);
  const [selectedFirm, setSelectedFirm] = useState<Firm | null>(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const hasFilters = search || categoryFilter || districtFilter || tierFilter;

  const filteredSample = useMemo(() => {
    if (!hasFilters) return null;
    let result = firms;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((f) => f.name.toLowerCase().includes(q));
    }
    if (categoryFilter) {
      result = result.filter((f) => f.categories.includes(categoryFilter));
    }
    if (districtFilter) {
      result = result.filter((f) => f.district === districtFilter);
    }
    if (tierFilter) {
      result = result.filter((f) => f.tier === tierFilter);
    }
    return result;
  }, [search, categoryFilter, districtFilter, tierFilter, hasFilters]);

  const totalCount = hasFilters ? (filteredSample?.length || 0) : TOTAL_FIRMS;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const paginatedFirms = useMemo(() => {
    if (hasFilters && filteredSample) {
      return filteredSample.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    }
    return getFirmsPage(page, PAGE_SIZE);
  }, [page, hasFilters, filteredSample]);

  const handleOpenDetail = (firm: Firm) => {
    setSelectedFirm(firm);
    onOpen();
  };

  const handleFilterChange = () => {
    setPage(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Katalog firem</h1>
          <p className="text-default-400 text-sm mt-1">
            Celkem {formatNumber(totalCount)} firem
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Hledat firmu..."
          value={search}
          onValueChange={(v) => {
            setSearch(v);
            handleFilterChange();
          }}
          startContent={<Search className="w-4 h-4 text-default-400" />}
          classNames={{
            inputWrapper: "bg-content2",
          }}
          className="sm:max-w-xs"
        />
        <Select
          placeholder="Kategorie"
          selectedKeys={categoryFilter ? [categoryFilter] : []}
          onSelectionChange={(keys) => {
            const val = (Array.from(keys)[0] as string) || "";
            setCategoryFilter(val);
            handleFilterChange();
          }}
          classNames={{
            trigger: "bg-content2",
          }}
          className="sm:max-w-[200px]"
        >
          {CATEGORIES.map((cat) => (
            <SelectItem key={cat}>{cat}</SelectItem>
          ))}
        </Select>
        <Select
          placeholder="Okres"
          selectedKeys={districtFilter ? [districtFilter] : []}
          onSelectionChange={(keys) => {
            const val = (Array.from(keys)[0] as string) || "";
            setDistrictFilter(val);
            handleFilterChange();
          }}
          classNames={{
            trigger: "bg-content2",
          }}
          className="sm:max-w-[200px]"
        >
          {DISTRICTS.map((dist) => (
            <SelectItem key={dist}>{dist}</SelectItem>
          ))}
        </Select>
        <Select
          placeholder="Tier"
          selectedKeys={tierFilter ? [tierFilter] : []}
          onSelectionChange={(keys) => {
            const val = (Array.from(keys)[0] as string) || "";
            setTierFilter(val);
            handleFilterChange();
          }}
          classNames={{
            trigger: "bg-content2",
          }}
          className="sm:max-w-[200px]"
        >
          {Object.entries(TIER_LABELS).map(([key, { label }]) => (
            <SelectItem key={key}>{label}</SelectItem>
          ))}
        </Select>
      </div>

      {/* Table */}
      <Table
        aria-label="Katalog firem"
        classNames={{
          wrapper: "bg-content1",
          th: "bg-content2 text-default-500",
        }}
      >
        <TableHeader>
          <TableColumn>Firma</TableColumn>
          <TableColumn>Kategorie</TableColumn>
          <TableColumn>Okres</TableColumn>
          <TableColumn>Tier</TableColumn>
          <TableColumn>Hodnoceni</TableColumn>
          <TableColumn>Overena</TableColumn>
          <TableColumn>Akce</TableColumn>
        </TableHeader>
        <TableBody emptyContent="Zadne firmy nenalezeny.">
          {paginatedFirms.map((firm) => {
            const tierInfo = TIER_LABELS[firm.tier];
            return (
              <TableRow key={firm.id}>
                <TableCell>
                  <div>
                    <p className="font-medium text-foreground">{firm.name}</p>
                    <p className="text-xs text-default-400">
                      ICO: {firm.ico}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <Chip size="sm" variant="flat" color="primary">
                    {firm.categories[0]}
                  </Chip>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-default-300">
                    {firm.district}
                  </span>
                </TableCell>
                <TableCell>
                  <Chip size="sm" variant="flat" color={tierInfo.color}>
                    {tierInfo.label}
                  </Chip>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-foreground font-medium">
                      {firm.rating}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">
                    {firm.verified ? (
                      <span className="text-green-400">&#10003;</span>
                    ) : (
                      <span className="text-default-500">&mdash;</span>
                    )}
                  </span>
                </TableCell>
                <TableCell>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    onPress={() => handleOpenDetail(firm)}
                    aria-label="Detail"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            total={totalPages}
            page={page}
            onChange={setPage}
            showControls
            classNames={{
              cursor: "bg-primary",
            }}
          />
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size="2xl"
        classNames={{
          base: "bg-content1",
          header: "border-b border-divider",
          footer: "border-t border-divider",
        }}
      >
        <ModalContent>
          {(onClose) =>
            selectedFirm && (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  <h2 className="text-xl font-bold text-foreground">
                    {selectedFirm.name}
                  </h2>
                  <p className="text-sm text-default-400">
                    ICO: {selectedFirm.ico}
                  </p>
                </ModalHeader>
                <ModalBody>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Kontakt */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider">
                        Kontakt
                      </h3>
                      <div className="space-y-2">
                        <p className="text-foreground">
                          {selectedFirm.contactPerson}
                        </p>
                        <p className="text-default-400 text-sm">
                          {selectedFirm.email}
                        </p>
                        <p className="text-default-400 text-sm">
                          {selectedFirm.phone}
                        </p>
                      </div>
                    </div>

                    {/* Firma */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider">
                        Firma
                      </h3>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {selectedFirm.categories.map((cat) => (
                            <Chip
                              key={cat}
                              size="sm"
                              variant="flat"
                              color="primary"
                            >
                              {cat}
                            </Chip>
                          ))}
                        </div>
                        <p className="text-sm">
                          <span className="text-default-400">Okres: </span>
                          <span className="text-foreground">
                            {selectedFirm.district}
                          </span>
                        </p>
                        <div className="text-sm flex items-center gap-2">
                          <span className="text-default-400">Tier: </span>
                          <Chip
                            size="sm"
                            variant="flat"
                            color={TIER_LABELS[selectedFirm.tier].color}
                          >
                            {TIER_LABELS[selectedFirm.tier].label}
                          </Chip>
                        </div>
                        {selectedFirm.website && (
                          <div className="text-sm flex items-center gap-1">
                            <Globe className="w-3 h-3 text-default-400" />
                            <a
                              href={selectedFirm.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              {selectedFirm.website}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Hodnoceni */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider">
                        Hodnoceni
                      </h3>
                      <div className="flex items-center gap-2">
                        <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                        <span className="text-4xl font-bold text-foreground">
                          {selectedFirm.rating}
                        </span>
                      </div>
                    </div>

                    {/* Popis */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider">
                        Popis
                      </h3>
                      <p className="text-default-300 text-sm leading-relaxed">
                        {selectedFirm.description}
                      </p>
                    </div>

                    {/* Web */}
                    {selectedFirm.website && (
                      <div className="space-y-3 md:col-span-2">
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider">
                          Web
                        </h3>
                        <a
                          href={selectedFirm.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline flex items-center gap-2"
                        >
                          <Globe className="w-4 h-4" />
                          {selectedFirm.website}
                        </a>
                      </div>
                    )}
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button color="default" variant="flat" onPress={onClose}>
                    Zavrit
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
