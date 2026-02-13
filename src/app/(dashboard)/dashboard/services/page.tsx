"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardBody,
  CardHeader,
  Chip,
  Progress,
  Tabs,
  Tab,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Textarea,
  useDisclosure,
} from "@heroui/react";
import {
  Package,
  Calendar,
  DollarSign,
  Mail,
  Wrench,
  Newspaper,
  Plus,
  Link as LinkIcon,
  Sparkles,
  Loader2,
  Eye,
  Globe,
  Tag,
  Search as SearchIcon,
  Image,
} from "lucide-react";
import { motion } from "framer-motion";
import { services, posts as initialPosts } from "@/lib/mock-data";
import {
  SERVICE_TYPES,
  SERVICE_STATUSES,
  POST_STATUSES,
} from "@/lib/constants";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils";
import type { Service, CeskeVyrobkyPost } from "@/lib/types";

type MainTab = "services" | "ceske-vyrobky";
type TypeFilter = "all" | Service["type"];
type PostFilter = "all" | "published" | "scheduled" | "draft";

// ── Simulated AI generation data ─────────────────────────────────
const AI_GENERATED: Record<string, Omit<CeskeVyrobkyPost, "id" | "createdAt" | "status" | "sourceUrl">> = {
  default: {
    title: "Český výrobce představuje inovativní produkt",
    body: "Česká firma přichází s novým produktem, který kombinuje tradiční řemeslné postupy s moderními technologiemi. Výrobek je plně vyroben v České republice z lokálních materiálů a splňuje nejpřísnější kvalitativní normy.\n\nFirma zaměstnává 25 pracovníků a ročně produkuje přes 10 000 kusů. Díky důrazu na kvalitu a inovace se stala jedním z lídrů ve svém oboru na českém trhu.\n\nProdukty jsou dostupné v síti kamenných prodejen i prostřednictvím e-shopu s doručením po celé ČR.",
    category: "Průmysl & Technologie",
    tags: ["české", "inovace", "kvalita", "výroba"],
    imageUrl: "/images/eshop/registrace-zdarma-600x400.jpg",
    seoTitle: "Český výrobce představuje inovativní produkt | ČeskéProdukty.cz",
    seoDescription: "Nový produkt české výroby kombinuje tradici s inovací. Plně vyrobeno v ČR z lokálních materiálů.",
  },
};

export default function ProduktyPage() {
  const [mainTab, setMainTab] = useState<MainTab>("services");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Produkty</h1>
          <p className="text-default-400 text-sm mt-1">
            Správa služeb a příspěvků České výrobky
          </p>
        </div>
      </div>

      <Tabs
        selectedKey={mainTab}
        onSelectionChange={(key) => setMainTab(key as MainTab)}
        variant="underlined"
        classNames={{
          tab: "text-default-400 data-[selected=true]:text-foreground",
          cursor: "bg-primary",
        }}
        size="lg"
      >
        <Tab
          key="services"
          title={
            <div className="flex items-center gap-2">
              <Wrench size={16} />
              <span>Služby</span>
              <Chip size="sm" variant="flat">{services.length}</Chip>
            </div>
          }
        />
        <Tab
          key="ceske-vyrobky"
          title={
            <div className="flex items-center gap-2">
              <Newspaper size={16} />
              <span>České výrobky</span>
            </div>
          }
        />
      </Tabs>

      {mainTab === "services" ? <ServicesTab /> : <CeskeVyrobkyTab />}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// SERVICES TAB
// ══════════════════════════════════════════════════════════════════
function ServicesTab() {
  const router = useRouter();
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const filteredServices =
    typeFilter === "all"
      ? services
      : services.filter((s) => s.type === typeFilter);

  const handleOpenService = (service: Service) => {
    setSelectedService(service);
    onOpen();
  };

  const handleEmailOffer = (service: Service, onClose: () => void) => {
    onClose();
    const params = new URLSearchParams({
      serviceId: service.id,
      serviceTitle: service.title,
      serviceDescription: service.description,
    });
    router.push(`/dashboard/emailing?${params.toString()}`);
  };

  return (
    <>
      <Tabs
        aria-label="Filtr typu služby"
        selectedKey={typeFilter}
        onSelectionChange={(key) => setTypeFilter(key as TypeFilter)}
        variant="solid"
        classNames={{
          tabList: "bg-content1 border border-divider",
          cursor: "bg-content2",
          tab: "text-default-400 data-[selected=true]:text-foreground",
        }}
      >
        <Tab key="all" title="Vše" />
        <Tab key="3d_printing" title="3D tisk" />
        <Tab key="abethandicap" title="Abethandicap" />
        <Tab key="business_club" title="Podnikatelský klub" />
        <Tab key="marketing" title="Marketing" />
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredServices.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex flex-col"
          >
            <ServiceCard service={service} onPress={handleOpenService} />
          </motion.div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12 text-default-500">
          Žádné služby v této kategorii.
        </div>
      )}

      {/* Service Detail Modal */}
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
            selectedService && (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <Wrench className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">
                      {selectedService.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <Chip size="sm" color={SERVICE_TYPES[selectedService.type].color} variant="flat">
                      {SERVICE_TYPES[selectedService.type].label}
                    </Chip>
                    <Chip size="sm" color={SERVICE_STATUSES[selectedService.status].color} variant="flat">
                      {SERVICE_STATUSES[selectedService.status].label}
                    </Chip>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Klient</h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <span className="text-foreground text-sm font-medium">{selectedService.clientName}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Popis služby</h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <p className="text-default-300 text-sm leading-relaxed">{selectedService.description}</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Finanční údaje</h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">Hodnota zakázky</span>
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-success" />
                            <span className="text-foreground text-sm font-bold">{formatCurrency(selectedService.value)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {selectedService.progress !== undefined && selectedService.status === "in_progress" && (
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Průběh</h3>
                        <div className="bg-content2 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-default-400 text-sm">Dokončeno</span>
                            <span className="text-foreground text-sm font-medium">{selectedService.progress} %</span>
                          </div>
                          <Progress value={selectedService.progress} maxValue={100} color="warning" size="md" className="max-w-full" classNames={{ track: "bg-content3" }} />
                        </div>
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Časová osa</h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">Vytvořeno</span>
                          <span className="text-foreground text-sm font-medium">{formatDateTime(selectedService.createdAt)}</span>
                        </div>
                        {selectedService.completedAt && (
                          <div className="flex items-center justify-between">
                            <span className="text-default-400 text-sm">Dokončeno</span>
                            <span className="text-foreground text-sm font-medium">{formatDateTime(selectedService.completedAt)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button color="primary" variant="flat" startContent={<Mail className="w-4 h-4" />} onPress={() => handleEmailOffer(selectedService, onClose)}>
                    Email o nabídce
                  </Button>
                  <Button color="default" variant="flat" onPress={onClose}>Zavřít</Button>
                </ModalFooter>
              </>
            )
          }
        </ModalContent>
      </Modal>
    </>
  );
}

function ServiceCard({ service, onPress }: { service: Service; onPress: (s: Service) => void }) {
  const typeConfig = SERVICE_TYPES[service.type];
  const statusConfig = SERVICE_STATUSES[service.status];

  return (
    <Card
      isPressable
      onPress={() => onPress(service)}
      style={{ flex: "1 1 0%" }}
      classNames={{
        base: "bg-content1 border border-divider hover:border-primary/50 transition-colors",
      }}
    >
      <CardHeader className="flex flex-col items-start gap-2 pb-2 shrink-0">
        <div className="flex items-center justify-between w-full">
          <h3 className="text-base font-semibold text-foreground leading-tight line-clamp-1">{service.title}</h3>
          <Chip size="sm" color={typeConfig.color} variant="flat" className="ml-2 shrink-0">{typeConfig.label}</Chip>
        </div>
        <Chip size="sm" color={statusConfig.color} variant="flat">{statusConfig.label}</Chip>
      </CardHeader>
      <CardBody className="pt-0 space-y-4 flex flex-col flex-1">
        <div>
          <p className="text-sm text-default-300">{service.clientName}</p>
          <p className="text-xs text-default-400 line-clamp-2 mt-1">{service.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign size={14} className="text-default-500" />
          <span className="text-sm font-medium text-foreground">{formatCurrency(service.value)}</span>
        </div>
        {service.progress !== undefined && service.status === "in_progress" && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-default-400">Průběh</span>
              <span className="text-xs font-medium text-foreground">{service.progress} %</span>
            </div>
            <Progress value={service.progress} maxValue={100} color="warning" size="sm" className="max-w-full" classNames={{ track: "bg-content2" }} />
          </div>
        )}
        <div className="border-t border-divider pt-3 space-y-1 mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-default-500">
            <Calendar size={12} />
            <span>Vytvořeno: {formatDate(service.createdAt)}</span>
          </div>
          {service.completedAt && (
            <div className="text-xs text-default-500 pl-[18px]">Dokončeno: {formatDate(service.completedAt)}</div>
          )}
        </div>
      </CardBody>
    </Card>
  );
}

// ══════════════════════════════════════════════════════════════════
// ČESKÉ VÝROBKY TAB
// ══════════════════════════════════════════════════════════════════
function CeskeVyrobkyTab() {
  const [posts, setPosts] = useState<CeskeVyrobkyPost[]>(initialPosts);
  const [postFilter, setPostFilter] = useState<PostFilter>("all");
  const [selectedPost, setSelectedPost] = useState<CeskeVyrobkyPost | null>(null);
  const createModal = useDisclosure();
  const detailModal = useDisclosure();

  // Create form state
  const [sourceUrl, setSourceUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPost, setGeneratedPost] = useState<typeof AI_GENERATED.default | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editSeoTitle, setEditSeoTitle] = useState("");
  const [editSeoDesc, setEditSeoDesc] = useState("");

  const filteredPosts = useMemo(() => {
    if (postFilter === "all") return posts;
    return posts.filter((p) => p.status === postFilter);
  }, [postFilter, posts]);

  const handleGenerate = () => {
    if (!sourceUrl.trim()) return;
    setIsGenerating(true);

    // Simulate AI generation with 2s delay
    setTimeout(() => {
      const generated = AI_GENERATED.default;
      setGeneratedPost(generated);
      setEditTitle(generated.title);
      setEditBody(generated.body);
      setEditCategory(generated.category);
      setEditSeoTitle(generated.seoTitle);
      setEditSeoDesc(generated.seoDescription);
      setIsGenerating(false);
    }, 2500);
  };

  const handleSavePost = (status: "draft" | "published", onClose: () => void) => {
    const now = new Date().toISOString();
    const newPost: CeskeVyrobkyPost = {
      id: `p${posts.length + 1}`,
      title: editTitle,
      body: editBody,
      category: editCategory,
      tags: generatedPost?.tags || ["české", "výrobky"],
      imageUrl: generatedPost?.imageUrl || "/images/eshop/registrace-zdarma-600x400.jpg",
      sourceUrl,
      seoTitle: editSeoTitle,
      seoDescription: editSeoDesc,
      status,
      publishedAt: status === "published" ? now : undefined,
      createdAt: now,
    };
    setPosts((prev) => [newPost, ...prev]);
    resetCreateForm();
    onClose();
  };

  const resetCreateForm = () => {
    setSourceUrl("");
    setGeneratedPost(null);
    setEditTitle("");
    setEditBody("");
    setEditCategory("");
    setEditSeoTitle("");
    setEditSeoDesc("");
    setIsGenerating(false);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Tabs
          selectedKey={postFilter}
          onSelectionChange={(key) => setPostFilter(key as PostFilter)}
          variant="solid"
          classNames={{
            tabList: "bg-content1 border border-divider",
            cursor: "bg-content2",
            tab: "text-default-400 data-[selected=true]:text-foreground",
          }}
        >
          <Tab key="all" title="Všechny" />
          <Tab key="published" title="Publikované" />
          <Tab key="scheduled" title="Naplánované" />
          <Tab key="draft" title="Koncepty" />
        </Tabs>
        <Button
          color="primary"
          startContent={<Plus className="w-4 h-4" />}
          onPress={() => { resetCreateForm(); createModal.onOpen(); }}
        >
          Nový příspěvek
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredPosts.map((post, index) => {
          const statusConfig = POST_STATUSES[post.status];
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col"
            >
              <Card
                isPressable
                onPress={() => { setSelectedPost(post); detailModal.onOpen(); }}
                style={{ flex: "1 1 0%" }}
                classNames={{
                  base: "bg-content1 border border-divider hover:border-primary/50 transition-colors",
                }}
              >
                {/* Image placeholder */}
                <div className="h-40 bg-gradient-to-br from-primary/20 via-secondary/10 to-success/20 flex items-center justify-center shrink-0">
                  <Image className="w-10 h-10 text-default-300" />
                </div>
                <CardBody className="space-y-3 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-foreground line-clamp-2 flex-1">{post.title}</h3>
                    <Chip size="sm" color={statusConfig.color} variant="flat" className="shrink-0">
                      {statusConfig.label}
                    </Chip>
                  </div>
                  <p className="text-xs text-default-400 line-clamp-3">{post.body}</p>
                  <div className="flex flex-wrap gap-1 h-7 overflow-hidden">
                    <Chip size="sm" variant="flat" color="secondary">{post.category}</Chip>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-default-500 mt-auto pt-2 border-t border-divider">
                    <Calendar size={12} />
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12 text-default-400">Žádné příspěvky v této kategorii.</div>
      )}

      {/* Create Post Modal */}
      <Modal
        isOpen={createModal.isOpen}
        onOpenChange={createModal.onOpenChange}
        size="3xl"
        scrollBehavior="inside"
        classNames={{ base: "bg-content1", header: "border-b border-divider", footer: "border-t border-divider" }}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">Nový příspěvek — AI generování</h2>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-6">
                  {/* Step 1: URL Input */}
                  <div>
                    <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <LinkIcon className="w-4 h-4" />
                      1. Zadejte odkaz na zdroj
                    </h3>
                    <div className="flex gap-3">
                      <Input
                        placeholder="https://www.priklad.cz/clanek-o-vyrobku"
                        value={sourceUrl}
                        onValueChange={setSourceUrl}
                        startContent={<Globe className="w-4 h-4 text-default-400" />}
                        classNames={{ inputWrapper: "bg-content2 flex-1" }}
                        className="flex-1"
                      />
                      <Button
                        color="primary"
                        isLoading={isGenerating}
                        isDisabled={!sourceUrl.trim() || isGenerating}
                        startContent={!isGenerating ? <Sparkles className="w-4 h-4" /> : undefined}
                        onPress={handleGenerate}
                      >
                        {isGenerating ? "Generuji..." : "Vygenerovat AI"}
                      </Button>
                    </div>
                  </div>

                  {/* Loading state */}
                  {isGenerating && (
                    <div className="flex flex-col items-center gap-4 py-8">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                        <Sparkles className="w-6 h-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      </div>
                      <div className="text-center">
                        <p className="text-foreground font-medium">AI analyzuje obsah...</p>
                        <p className="text-xs text-default-400 mt-1">Extrakce textu, generování SEO, výběr kategorie</p>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Generated content (editable) */}
                  {generatedPost && !isGenerating && (
                    <>
                      <div className="bg-success/10 border border-success/30 rounded-lg p-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-success shrink-0" />
                        <span className="text-sm text-success">AI úspěšně vygenerovalo obsah. Můžete ho upravit před publikací.</span>
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Newspaper className="w-4 h-4" />
                          2. Obsah příspěvku
                        </h3>
                        <div className="space-y-4">
                          <Input label="Titulek" value={editTitle} onValueChange={setEditTitle} classNames={{ inputWrapper: "bg-content2" }} />
                          <Textarea label="Obsah článku" value={editBody} onValueChange={setEditBody} minRows={6} classNames={{ inputWrapper: "bg-content2" }} />
                          <Input label="Kategorie" value={editCategory} onValueChange={setEditCategory} startContent={<Tag className="w-4 h-4 text-default-400" />} classNames={{ inputWrapper: "bg-content2" }} />
                          <div className="flex flex-wrap gap-1.5">
                            {generatedPost.tags.map((tag) => (
                              <Chip key={tag} size="sm" variant="flat" color="secondary">{tag}</Chip>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <SearchIcon className="w-4 h-4" />
                          3. SEO metadata
                        </h3>
                        <div className="space-y-4">
                          <Input label="SEO titulek" value={editSeoTitle} onValueChange={setEditSeoTitle} classNames={{ inputWrapper: "bg-content2" }} />
                          <Textarea label="SEO popis" value={editSeoDesc} onValueChange={setEditSeoDesc} minRows={2} classNames={{ inputWrapper: "bg-content2" }} />
                        </div>
                      </div>

                      {/* Preview card */}
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          Náhled v katalogu
                        </h3>
                        <div className="bg-content2 rounded-lg overflow-hidden border border-divider">
                          <div className="h-32 bg-gradient-to-br from-primary/20 via-secondary/10 to-success/20 flex items-center justify-center">
                            <Image className="w-8 h-8 text-default-300" />
                          </div>
                          <div className="p-4 space-y-2">
                            <h4 className="font-bold text-foreground">{editTitle || "Název příspěvku"}</h4>
                            <p className="text-xs text-default-400 line-clamp-2">{editBody || "Obsah příspěvku..."}</p>
                            <Chip size="sm" variant="flat" color="secondary">{editCategory || "Kategorie"}</Chip>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="default" variant="flat" onPress={() => { resetCreateForm(); onClose(); }}>Zrušit</Button>
                {generatedPost && !isGenerating && (
                  <>
                    <Button
                      color="default"
                      variant="flat"
                      isDisabled={!editTitle.trim()}
                      onPress={() => handleSavePost("draft", onClose)}
                    >
                      Uložit koncept
                    </Button>
                    <Button
                      color="primary"
                      startContent={<Newspaper className="w-4 h-4" />}
                      isDisabled={!editTitle.trim() || !editBody.trim()}
                      onPress={() => handleSavePost("published", onClose)}
                    >
                      Publikovat
                    </Button>
                  </>
                )}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Post Detail Modal */}
      <Modal
        isOpen={detailModal.isOpen}
        onOpenChange={detailModal.onOpenChange}
        size="2xl"
        scrollBehavior="inside"
        classNames={{ base: "bg-content1", header: "border-b border-divider", footer: "border-t border-divider" }}
      >
        <ModalContent>
          {(onClose) =>
            selectedPost && (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <Newspaper className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">{selectedPost.title}</h2>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <Chip size="sm" color={POST_STATUSES[selectedPost.status].color} variant="flat">
                      {POST_STATUSES[selectedPost.status].label}
                    </Chip>
                    <Chip size="sm" variant="flat" color="secondary">{selectedPost.category}</Chip>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-6">
                    <div className="h-48 bg-gradient-to-br from-primary/20 via-secondary/10 to-success/20 rounded-lg flex items-center justify-center">
                      <Image className="w-12 h-12 text-default-300" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Obsah</h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <p className="text-default-300 text-sm whitespace-pre-line leading-relaxed">{selectedPost.body}</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Tagy</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedPost.tags.map((tag) => (
                          <Chip key={tag} size="sm" variant="flat" color="secondary">{tag}</Chip>
                        ))}
                      </div>
                    </div>
                    {selectedPost.sourceUrl && (
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Zdroj</h3>
                        <div className="bg-content2 rounded-lg p-4 flex items-center gap-2">
                          <Globe className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm text-primary truncate">{selectedPost.sourceUrl}</span>
                        </div>
                      </div>
                    )}
                    {selectedPost.seoTitle && (
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">SEO</h3>
                        <div className="bg-content2 rounded-lg p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-default-400 text-sm">Title</span>
                            <span className="text-foreground text-sm font-medium text-right max-w-[70%]">{selectedPost.seoTitle}</span>
                          </div>
                          <div className="flex items-start justify-between">
                            <span className="text-default-400 text-sm">Description</span>
                            <span className="text-foreground text-sm text-right max-w-[70%]">{selectedPost.seoDescription}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Datum</h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">Vytvořeno</span>
                          <span className="text-foreground text-sm">{formatDateTime(selectedPost.createdAt)}</span>
                        </div>
                        {selectedPost.publishedAt && (
                          <div className="flex items-center justify-between">
                            <span className="text-default-400 text-sm">Publikováno</span>
                            <span className="text-foreground text-sm">{formatDateTime(selectedPost.publishedAt)}</span>
                          </div>
                        )}
                        {selectedPost.scheduledAt && (
                          <div className="flex items-center justify-between">
                            <span className="text-default-400 text-sm">Naplánováno</span>
                            <span className="text-foreground text-sm">{formatDateTime(selectedPost.scheduledAt)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button color="default" variant="flat" onPress={onClose}>Zavřít</Button>
                </ModalFooter>
              </>
            )
          }
        </ModalContent>
      </Modal>
    </>
  );
}
