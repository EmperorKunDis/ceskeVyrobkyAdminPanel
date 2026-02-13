"use client";

import { useState, useMemo } from "react";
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
} from "@heroui/react";
import {
  Newspaper,
  Plus,
  Calendar,
  User,
  Tag,
  Users,
  Phone,
  Mail,
  Pencil,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { newsArticles as initialArticles, teamMembers } from "@/lib/mock-data";
import type { NewsArticle, TeamMember } from "@/lib/types";
import { NEWS_STATUSES } from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/utils";

type MainTab = "articles" | "team";
type ArticleFilter = "all" | "published" | "draft" | "archived";

export default function AktualityPage() {
  const [mainTab, setMainTab] = useState<MainTab>("articles");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Aktuality</h1>
          <p className="text-default-400 text-sm mt-1">
            Správa článků a novinek portálu ČeskéProdukty.cz
          </p>
        </div>
      </div>

      {/* Main Tabs */}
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
          key="articles"
          title={
            <div className="flex items-center gap-2">
              <Newspaper size={16} />
              <span>Články</span>
              <Chip size="sm" variant="flat">
                {initialArticles.length}
              </Chip>
            </div>
          }
        />
        <Tab
          key="team"
          title={
            <div className="flex items-center gap-2">
              <Users size={16} />
              <span>Tým</span>
              <Chip size="sm" variant="flat">
                {teamMembers.length}
              </Chip>
            </div>
          }
        />
      </Tabs>

      {mainTab === "articles" ? <ArticlesTab /> : <TeamTab />}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// ARTICLES TAB
// ══════════════════════════════════════════════════════════════════
function ArticlesTab() {
  const [articles, setArticles] = useState<NewsArticle[]>(initialArticles);
  const [articleFilter, setArticleFilter] = useState<ArticleFilter>("all");
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );
  const detailModal = useDisclosure();
  const createModal = useDisclosure();

  // Create form state
  const [newTitle, setNewTitle] = useState("");
  const [newExcerpt, setNewExcerpt] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newTags, setNewTags] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");

  const filteredArticles = useMemo(() => {
    if (articleFilter === "all") return articles;
    return articles.filter((a) => a.status === articleFilter);
  }, [articleFilter, articles]);

  const resetCreateForm = () => {
    setNewTitle("");
    setNewExcerpt("");
    setNewBody("");
    setNewAuthor("");
    setNewTags("");
    setNewImageUrl("");
  };

  const handleSaveArticle = (
    status: "draft" | "published",
    onClose: () => void
  ) => {
    const now = new Date().toISOString();
    const parsedTags = newTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const newArticle: NewsArticle = {
      id: `news-${articles.length + 1}`,
      title: newTitle,
      excerpt: newExcerpt,
      body: newBody,
      imageUrl: newImageUrl || "/images/aktuality/obnova-portalu-Ceskeprodukty-640x480.jpg",
      author: newAuthor || "Redakce",
      status,
      publishedAt: status === "published" ? now : undefined,
      createdAt: now,
      tags: parsedTags.length > 0 ? parsedTags : ["novinka"],
    };
    setArticles((prev) => [newArticle, ...prev]);
    resetCreateForm();
    onClose();
  };

  const handleOpenDetail = (article: NewsArticle) => {
    setSelectedArticle(article);
    detailModal.onOpen();
  };

  const handleOpenCreate = () => {
    resetCreateForm();
    createModal.onOpen();
  };

  return (
    <>
      {/* Sub-filter tabs + create button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Tabs
          aria-label="Filtr statusu článků"
          selectedKey={articleFilter}
          onSelectionChange={(key) => setArticleFilter(key as ArticleFilter)}
          variant="solid"
          classNames={{
            tabList: "bg-content1 border border-divider",
            cursor: "bg-content2",
            tab: "text-default-400 data-[selected=true]:text-foreground",
          }}
        >
          <Tab key="all" title="Všechny" />
          <Tab key="published" title="Publikované" />
          <Tab key="draft" title="Koncepty" />
          <Tab key="archived" title="Archivované" />
        </Tabs>
        <Button
          color="primary"
          startContent={<Plus className="w-4 h-4" />}
          onPress={handleOpenCreate}
        >
          Nový článek
        </Button>
      </div>

      {/* Article cards grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredArticles.map((article, index) => {
          const statusConfig = NEWS_STATUSES[article.status];
          return (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col"
            >
              <Card
                isPressable
                onPress={() => handleOpenDetail(article)}
                style={{ flex: "1 1 0%" }}
                classNames={{
                  base: "bg-content1 border border-divider hover:border-primary/50 transition-colors overflow-hidden",
                }}
              >
                {/* Article image */}
                <div className="relative h-48 w-full shrink-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-success/20">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                <CardBody className="space-y-3 flex flex-col flex-1">
                  {/* Status chip */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-foreground line-clamp-2 flex-1">
                      {article.title}
                    </h3>
                    <Chip
                      size="sm"
                      color={statusConfig.color}
                      variant="flat"
                      className="shrink-0"
                    >
                      {statusConfig.label}
                    </Chip>
                  </div>

                  {/* Excerpt */}
                  <p className="text-xs text-default-400 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 min-h-[28px]">
                    {article.tags.slice(0, 3).map((tag) => (
                      <Chip
                        key={tag}
                        size="sm"
                        variant="flat"
                        color="secondary"
                      >
                        {tag}
                      </Chip>
                    ))}
                    {article.tags.length > 3 && (
                      <Chip size="sm" variant="flat" color="default">
                        +{article.tags.length - 3}
                      </Chip>
                    )}
                  </div>

                  {/* Footer: author + date */}
                  <div className="flex items-center justify-between border-t border-divider pt-3 mt-auto">
                    <div className="flex items-center gap-1.5 text-xs text-default-500">
                      <User size={12} />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-default-500">
                      <Calendar size={12} />
                      <span>
                        {formatDate(
                          article.publishedAt || article.createdAt
                        )}
                      </span>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12 text-default-400">
          Žádné články v této kategorii.
        </div>
      )}

      {/* ── Article Detail Modal ────────────────────────────────── */}
      <Modal
        isOpen={detailModal.isOpen}
        onOpenChange={detailModal.onOpenChange}
        size="3xl"
        scrollBehavior="inside"
        classNames={{
          base: "bg-content1",
          header: "border-b border-divider",
          footer: "border-t border-divider",
        }}
      >
        <ModalContent>
          {(onClose) =>
            selectedArticle && (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <Newspaper className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">
                      {selectedArticle.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <Chip
                      size="sm"
                      color={NEWS_STATUSES[selectedArticle.status].color}
                      variant="flat"
                    >
                      {NEWS_STATUSES[selectedArticle.status].label}
                    </Chip>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-6">
                    {/* Full-width image */}
                    <div className="relative h-64 w-full rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/10 to-success/20">
                      <Image
                        src={selectedArticle.imageUrl}
                        alt={selectedArticle.title}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>

                    {/* Body */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Obsah článku
                      </h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <p className="text-default-300 text-sm whitespace-pre-line leading-relaxed">
                          {selectedArticle.body}
                        </p>
                      </div>
                    </div>

                    {/* Author & Date */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Informace
                      </h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Autor
                          </span>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-default-400" />
                            <span className="text-foreground text-sm font-medium">
                              {selectedArticle.author}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Vytvořeno
                          </span>
                          <span className="text-foreground text-sm">
                            {formatDateTime(selectedArticle.createdAt)}
                          </span>
                        </div>
                        {selectedArticle.publishedAt && (
                          <div className="flex items-center justify-between">
                            <span className="text-default-400 text-sm">
                              Publikováno
                            </span>
                            <span className="text-foreground text-sm">
                              {formatDateTime(selectedArticle.publishedAt)}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-default-400 text-sm">
                            Status
                          </span>
                          <Chip
                            size="sm"
                            color={
                              NEWS_STATUSES[selectedArticle.status].color
                            }
                            variant="flat"
                          >
                            {NEWS_STATUSES[selectedArticle.status].label}
                          </Chip>
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Tagy
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedArticle.tags.map((tag) => (
                          <Chip
                            key={tag}
                            size="sm"
                            variant="flat"
                            color="secondary"
                          >
                            {tag}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button
                    color="primary"
                    variant="flat"
                    startContent={<Pencil className="w-4 h-4" />}
                  >
                    Upravit
                  </Button>
                  <Button color="default" variant="flat" onPress={onClose}>
                    Zavřít
                  </Button>
                </ModalFooter>
              </>
            )
          }
        </ModalContent>
      </Modal>

      {/* ── Create Article Modal ────────────────────────────────── */}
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
                <FileText className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">
                  Nový článek
                </h2>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Titulek"
                    placeholder="Zadejte název článku"
                    value={newTitle}
                    onValueChange={setNewTitle}
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <Textarea
                    label="Perex"
                    placeholder="Krátký popis článku (excerpt)"
                    value={newExcerpt}
                    onValueChange={setNewExcerpt}
                    minRows={2}
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <Textarea
                    label="Obsah článku"
                    placeholder="Napište plný obsah článku..."
                    value={newBody}
                    onValueChange={setNewBody}
                    minRows={8}
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <Input
                    label="Autor"
                    placeholder="Jméno autora"
                    value={newAuthor}
                    onValueChange={setNewAuthor}
                    startContent={
                      <User className="w-4 h-4 text-default-400" />
                    }
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <Input
                    label="Tagy"
                    placeholder="Oddělte čárkou, např: novinka, katalog, firmy"
                    value={newTags}
                    onValueChange={setNewTags}
                    startContent={
                      <Tag className="w-4 h-4 text-default-400" />
                    }
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
                  <Input
                    label="URL obrázku"
                    placeholder="https://example.com/obrazek.jpg"
                    value={newImageUrl}
                    onValueChange={setNewImageUrl}
                    classNames={{ inputWrapper: "bg-content2" }}
                  />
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
                  Zrušit
                </Button>
                <Button
                  color="default"
                  variant="flat"
                  isDisabled={!newTitle.trim()}
                  onPress={() => handleSaveArticle("draft", onClose)}
                  startContent={<FileText className="w-4 h-4" />}
                >
                  Uložit koncept
                </Button>
                <Button
                  color="primary"
                  isDisabled={!newTitle.trim() || !newBody.trim()}
                  onPress={() => handleSaveArticle("published", onClose)}
                  startContent={<Newspaper className="w-4 h-4" />}
                >
                  Publikovat
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

// ══════════════════════════════════════════════════════════════════
// TEAM TAB
// ══════════════════════════════════════════════════════════════════
function TeamTab() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const detailModal = useDisclosure();

  const handleOpenDetail = (member: TeamMember) => {
    setSelectedMember(member);
    detailModal.onOpen();
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex flex-col"
          >
            <Card
              isPressable
              onPress={() => handleOpenDetail(member)}
              style={{ flex: "1 1 0%" }}
              classNames={{
                base: "bg-content1 border border-divider hover:border-primary/50 transition-colors",
              }}
            >
              <CardBody className="flex flex-col items-center text-center space-y-4 py-6">
                {/* Avatar photo */}
                <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto bg-gradient-to-br from-primary/30 to-secondary/30">
                  <Image
                    src={member.photoUrl}
                    alt={member.name}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Name & Role */}
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-default-400 mt-0.5">
                    {member.role}
                  </p>
                </div>

                {/* Bio */}
                <p className="text-xs text-default-300 text-center line-clamp-3 px-2">
                  {member.bio}
                </p>

                {/* Contact info */}
                <div className="w-full space-y-2 pt-3 border-t border-divider mt-auto">
                  <div className="flex items-center justify-center gap-2 text-xs text-default-500">
                    <Phone size={12} className="shrink-0" />
                    <span>{member.phone}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs text-default-500">
                    <Mail size={12} className="shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* ── Team Member Detail Modal ────────────────────────────── */}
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
            selectedMember && (
              <>
                <ModalHeader className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-bold text-foreground">
                    {selectedMember.name}
                  </h2>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-6">
                    {/* Large photo */}
                    <div className="flex justify-center">
                      <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-primary/30 to-secondary/30">
                        <Image
                          src={selectedMember.photoUrl}
                          alt={selectedMember.name}
                          fill
                          className="object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display =
                              "none";
                          }}
                        />
                      </div>
                    </div>

                    {/* Name & Role */}
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-foreground">
                        {selectedMember.name}
                      </h3>
                      <p className="text-default-400 mt-1">
                        {selectedMember.role}
                      </p>
                    </div>

                    {/* Bio */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        O členu týmu
                      </h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <p className="text-default-300 text-sm leading-relaxed">
                          {selectedMember.bio}
                        </p>
                      </div>
                    </div>

                    {/* Contact details */}
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">
                        Kontaktní údaje
                      </h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-default-400" />
                            <span className="text-default-400 text-sm">
                              Telefon
                            </span>
                          </div>
                          <span className="text-foreground text-sm font-medium">
                            {selectedMember.phone}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-default-400" />
                            <span className="text-default-400 text-sm">
                              Email
                            </span>
                          </div>
                          <span className="text-foreground text-sm font-medium">
                            {selectedMember.email}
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
                    startContent={<Pencil className="w-4 h-4" />}
                  >
                    Upravit
                  </Button>
                  <Button color="default" variant="flat" onPress={onClose}>
                    Zavřít
                  </Button>
                </ModalFooter>
              </>
            )
          }
        </ModalContent>
      </Modal>
    </>
  );
}
