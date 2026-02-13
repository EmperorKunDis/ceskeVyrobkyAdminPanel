"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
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
  Input,
  Textarea,
  Tabs,
  Tab,
  useDisclosure,
  Select,
  SelectItem,
  Switch,
} from "@heroui/react";
import {
  ShoppingCart,
  Package,
  Tag,
  TrendingUp,
  Plus,
  Calendar,
  Edit3,
  Box,
} from "lucide-react";
import { motion } from "framer-motion";
import { shopProducts } from "@/lib/mock-data";
import type { ShopProduct } from "@/lib/types";
import { SHOP_CATEGORIES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

type CategoryFilter = "all" | ShopProduct["category"];

const formatPrice = (price: number) =>
  price === 0 ? "Zdarma" : `${price.toLocaleString("cs-CZ")} Kc`;

export default function EshopPage() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(
    null
  );
  const detailModal = useDisclosure();
  const createModal = useDisclosure();

  // Create form state
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newSalePrice, setNewSalePrice] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newStockCount, setNewStockCount] = useState("");
  const [newInStock, setNewInStock] = useState(true);
  const [newFeatured, setNewFeatured] = useState(false);

  const filteredProducts = useMemo(() => {
    if (categoryFilter === "all") return shopProducts;
    return shopProducts.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  // Stats
  const totalProducts = shopProducts.length;
  const inStockCount = shopProducts.filter((p) => p.inStock).length;
  const onSaleCount = shopProducts.filter((p) => p.salePrice != null).length;
  const totalRevenue = shopProducts.reduce(
    (sum, p) => sum + (p.salePrice ?? p.price),
    0
  );

  const handleOpenDetail = (product: ShopProduct) => {
    setSelectedProduct(product);
    detailModal.onOpen();
  };

  const resetCreateForm = () => {
    setNewTitle("");
    setNewDescription("");
    setNewPrice("");
    setNewSalePrice("");
    setNewCategory("");
    setNewStockCount("");
    setNewInStock(true);
    setNewFeatured(false);
  };

  const stats = [
    {
      label: "Produktu",
      value: totalProducts,
      icon: Package,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Skladem",
      value: inStockCount,
      icon: Box,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      label: "Ve sleve",
      value: onSaleCount,
      icon: Tag,
      color: "text-warning",
      bg: "bg-warning/10",
    },
    {
      label: "Obrat",
      value: formatPrice(totalRevenue),
      icon: TrendingUp,
      color: "text-secondary",
      bg: "bg-secondary/10",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Obchod Abethandicap
          </h1>
          <p className="text-default-400 text-sm mt-1">
            E-shop s produkty podporujicimi zamestnavani OZP
          </p>
        </div>
        <Button
          color="primary"
          startContent={<Plus className="w-4 h-4" />}
          onPress={() => {
            resetCreateForm();
            createModal.onOpen();
          }}
        >
          Novy produkt
        </Button>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex flex-col"
          >
            <Card
              style={{ flex: "1 1 0%" }}
              classNames={{
                base: "bg-content1 border border-divider",
              }}
            >
              <CardBody className="flex flex-row items-center gap-4 py-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-default-400 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filter tabs */}
      <Tabs
        aria-label="Filtr kategorie"
        selectedKey={categoryFilter}
        onSelectionChange={(key) => setCategoryFilter(key as CategoryFilter)}
        variant="solid"
        classNames={{
          tabList: "bg-content1 border border-divider",
          cursor: "bg-content2",
          tab: "text-default-400 data-[selected=true]:text-foreground",
        }}
      >
        <Tab key="all" title="Vsechny" />
        <Tab key="3d_tisk" title="3D tisk" />
        <Tab key="kancelar" title="Kancelar" />
        <Tab key="darky" title="Darky" />
        <Tab key="hygiena" title="Hygiena" />
        <Tab key="sluzby" title="Sluzby" />
        <Tab key="potraviny" title="Potraviny" />
      </Tabs>

      {/* Product grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredProducts.map((product, index) => {
          const catConfig = SHOP_CATEGORIES[product.category];
          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col"
            >
              <Card
                isPressable
                onPress={() => handleOpenDetail(product)}
                style={{ flex: "1 1 0%" }}
                classNames={{
                  base: "bg-content1 border border-divider hover:border-primary/50 transition-colors",
                }}
              >
                {/* Product image */}
                <div className="relative h-[200px] w-full overflow-hidden shrink-0">
                  <Image
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {product.salePrice != null && (
                    <div className="absolute top-3 right-3">
                      <Chip size="sm" color="danger" variant="solid">
                        SLEVA
                      </Chip>
                    </div>
                  )}
                </div>

                <CardBody className="space-y-3 flex flex-col flex-1">
                  {/* Title */}
                  <h3 className="text-sm font-bold text-foreground line-clamp-1">
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-default-400 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Category chip */}
                  <div>
                    <Chip
                      size="sm"
                      variant="flat"
                      color={catConfig.color}
                    >
                      {catConfig.label}
                    </Chip>
                  </div>

                  {/* Price section */}
                  <div className="flex items-center gap-2">
                    {product.salePrice != null ? (
                      <>
                        <span className="text-xs text-default-400 line-through">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-sm font-bold text-success">
                          {formatPrice(product.salePrice)}
                        </span>
                      </>
                    ) : (
                      <span className="text-sm font-bold text-foreground">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>

                  {/* Stock indicator */}
                  <div>
                    {product.inStock ? (
                      <Chip size="sm" variant="flat" color="success">
                        Skladem ({product.stockCount} ks)
                      </Chip>
                    ) : (
                      <Chip size="sm" variant="flat" color="danger">
                        Vyprodano
                      </Chip>
                    )}
                  </div>

                  {/* Footer with date */}
                  <div className="flex items-center gap-1.5 text-xs text-default-500 mt-auto pt-3 border-t border-divider">
                    <Calendar size={12} />
                    <span>{formatDate(product.createdAt)}</span>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-default-400">
          Zadne produkty v teto kategorii.
        </div>
      )}

      {/* Product Detail Modal */}
      <Modal
        isOpen={detailModal.isOpen}
        onOpenChange={detailModal.onOpenChange}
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
            selectedProduct && (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">
                      {selectedProduct.title}
                    </h2>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-6">
                    {/* Large image */}
                    <div className="relative h-64 w-full rounded-lg overflow-hidden">
                      <Image
                        src={selectedProduct.imageUrl}
                        alt={selectedProduct.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 672px"
                      />
                    </div>

                    {/* Full description */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Popis
                      </h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <p className="text-default-300 text-sm leading-relaxed">
                          {selectedProduct.description}
                        </p>
                      </div>
                    </div>

                    {/* Price details */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Cena
                      </h3>
                      <div className="bg-content2 rounded-lg p-4">
                        {selectedProduct.salePrice != null ? (
                          <div className="flex items-center gap-4">
                            <div>
                              <span className="text-xs text-default-400">
                                Puvodni cena
                              </span>
                              <p className="text-default-400 line-through text-lg">
                                {formatPrice(selectedProduct.price)}
                              </p>
                            </div>
                            <div>
                              <span className="text-xs text-success">
                                Akcni cena
                              </span>
                              <p className="text-success font-bold text-lg">
                                {formatPrice(selectedProduct.salePrice)}
                              </p>
                            </div>
                            <Chip size="sm" color="danger" variant="solid">
                              SLEVA
                            </Chip>
                          </div>
                        ) : (
                          <p className="text-foreground font-bold text-lg">
                            {formatPrice(selectedProduct.price)}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Category & Stock */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                          Kategorie
                        </h3>
                        <div className="bg-content2 rounded-lg p-4">
                          <Chip
                            size="sm"
                            variant="flat"
                            color={
                              SHOP_CATEGORIES[selectedProduct.category].color
                            }
                          >
                            {SHOP_CATEGORIES[selectedProduct.category].label}
                          </Chip>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                          Sklad
                        </h3>
                        <div className="bg-content2 rounded-lg p-4">
                          {selectedProduct.inStock ? (
                            <Chip size="sm" variant="flat" color="success">
                              Skladem ({selectedProduct.stockCount} ks)
                            </Chip>
                          ) : (
                            <Chip size="sm" variant="flat" color="danger">
                              Vyprodano
                            </Chip>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Created date */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Datum vytvoreni
                      </h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-default-400" />
                          <span className="text-foreground text-sm">
                            {formatDate(selectedProduct.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button
                    color="primary"
                    variant="flat"
                    startContent={<Edit3 className="w-4 h-4" />}
                  >
                    Upravit
                  </Button>
                  <Button color="default" variant="flat" onPress={onClose}>
                    Zavrit
                  </Button>
                </ModalFooter>
              </>
            )
          }
        </ModalContent>
      </Modal>

      {/* Add Product Modal */}
      <Modal
        isOpen={createModal.isOpen}
        onOpenChange={createModal.onOpenChange}
        size="3xl"
        scrollBehavior="inside"
        classNames={{
          base: "bg-content1",
          header: "border-b border-divider",
          footer: "border-t border-divider",
        }}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center gap-3">
                <Plus className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">
                  Novy produkt
                </h2>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-5">
                  <Input
                    label="Nazev produktu"
                    placeholder="Zadejte nazev produktu..."
                    value={newTitle}
                    onValueChange={setNewTitle}
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <Textarea
                    label="Popis"
                    placeholder="Popis produktu..."
                    value={newDescription}
                    onValueChange={setNewDescription}
                    minRows={3}
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Cena"
                      placeholder="0"
                      type="number"
                      value={newPrice}
                      onValueChange={setNewPrice}
                      endContent={
                        <span className="text-default-400 text-sm">Kc</span>
                      }
                      classNames={{ inputWrapper: "bg-content2" }}
                    />
                    <Input
                      label="Akcni cena (volitelne)"
                      placeholder="0"
                      type="number"
                      value={newSalePrice}
                      onValueChange={setNewSalePrice}
                      endContent={
                        <span className="text-default-400 text-sm">Kc</span>
                      }
                      classNames={{ inputWrapper: "bg-content2" }}
                    />
                  </div>
                  <Select
                    label="Kategorie"
                    placeholder="Vyberte kategorii..."
                    selectedKeys={newCategory ? [newCategory] : []}
                    onSelectionChange={(keys) => {
                      const val = (Array.from(keys)[0] as string) || "";
                      setNewCategory(val);
                    }}
                    classNames={{ trigger: "bg-content2" }}
                  >
                    {Object.entries(SHOP_CATEGORIES).map(([key, { label }]) => (
                      <SelectItem key={key}>{label}</SelectItem>
                    ))}
                  </Select>
                  <Input
                    label="Pocet kusu"
                    placeholder="0"
                    type="number"
                    value={newStockCount}
                    onValueChange={setNewStockCount}
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">Skladem</span>
                      <Switch
                        isSelected={newInStock}
                        onValueChange={setNewInStock}
                        size="sm"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        Doporuceny
                      </span>
                      <Switch
                        isSelected={newFeatured}
                        onValueChange={setNewFeatured}
                        size="sm"
                      />
                    </div>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button
                  color="default"
                  variant="flat"
                  onPress={() => {
                    resetCreateForm();
                    onClose();
                  }}
                >
                  Zrusit
                </Button>
                <Button
                  color="primary"
                  startContent={<Plus className="w-4 h-4" />}
                  isDisabled={!newTitle.trim() || !newCategory}
                >
                  Pridat produkt
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </motion.div>
  );
}
