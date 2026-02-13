"use client";

import { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Tabs,
  Tab,
  Chip,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
  Checkbox,
  useDisclosure,
  Progress,
  Switch,
  Tooltip,
} from "@heroui/react";
import {
  Mail,
  Plus,
  Send,
  Eye,
  Calendar,
  Users,
  Filter,
  FileText,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Link as LinkIcon,
  Image,
  Variable,
  Sparkles,
  Zap,
  Clock,
  UserPlus,
  ArrowUpCircle,
  Play,
  Pause,
  BarChart3,
  MousePointerClick,
  MailOpen,
  AlertCircle,
  Copy,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { campaigns as initialCampaigns, firms, automationFlows as initialFlows } from "@/lib/mock-data";
import {
  CAMPAIGN_STATUSES,
  EMAIL_TEMPLATES,
  CATEGORIES,
  DISTRICTS,
  TIER_LABELS,
  TEMPLATE_VARIABLES,
} from "@/lib/constants";
import { formatDate, formatDateTime, formatNumber } from "@/lib/utils";
import type { EmailCampaign, RecipientFilters, AutomationFlow } from "@/lib/types";

type StatusFilter = "all" | "draft" | "scheduled" | "sent";
type MainTab = "campaigns" | "automation" | "templates";
type CreateTab = "content" | "recipients" | "schedule" | "preview";

function EmailingContent() {
  const searchParams = useSearchParams();
  const [campaigns, setCampaigns] = useState<EmailCampaign[]>(initialCampaigns);
  const [flows, setFlows] = useState<AutomationFlow[]>(initialFlows);
  const [mainTab, setMainTab] = useState<MainTab>("campaigns");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedCampaign, setSelectedCampaign] = useState<EmailCampaign | null>(null);
  const [createTab, setCreateTab] = useState<CreateTab>("content");

  const createModal = useDisclosure();
  const detailModal = useDisclosure();

  // Create form state
  const [template, setTemplate] = useState("custom");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [filterTiers, setFilterTiers] = useState<string[]>([]);
  const [filterCategories, setFilterCategories] = useState<string[]>([]);
  const [filterDistricts, setFilterDistricts] = useState<string[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sourceServiceId, setSourceServiceId] = useState<string | undefined>();
  const [sourceServiceTitle, setSourceServiceTitle] = useState<string | undefined>();
  const [scheduleType, setScheduleType] = useState<"now" | "scheduled">("now");

  const resetForm = useCallback(() => {
    setTemplate("custom");
    setSubject("");
    setBody("");
    setFilterTiers([]);
    setFilterCategories([]);
    setFilterDistricts([]);
    setVerifiedOnly(false);
    setSourceServiceId(undefined);
    setSourceServiceTitle(undefined);
    setCreateTab("content");
    setScheduleType("now");
  }, []);

  // Auto-open from service redirect
  useEffect(() => {
    const serviceId = searchParams.get("serviceId");
    const serviceTitle = searchParams.get("serviceTitle");
    const serviceDescription = searchParams.get("serviceDescription");
    if (serviceId && serviceTitle) {
      resetForm();
      setTemplate("service_offer");
      setSubject(`Nabídka služby: ${serviceTitle}`);
      setBody(`Vážení partneři,\n\nrádi bychom vám představili naši službu: ${serviceTitle}.\n\n${serviceDescription || ""}\n\nV případě zájmu nás neváhejte kontaktovat pro individuální nabídku.\n\nS pozdravem,\nTým ČeskéProdukty.cz`);
      setSourceServiceId(serviceId);
      setSourceServiceTitle(serviceTitle);
      setFilterTiers(["premium", "business"]);
      setVerifiedOnly(true);
      createModal.onOpen();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filteredCampaigns = useMemo(() => {
    if (statusFilter === "all") return campaigns;
    return campaigns.filter((c) => c.status === statusFilter);
  }, [statusFilter, campaigns]);

  const recipientPreview = useMemo(() => {
    let filtered = firms;
    if (filterTiers.length > 0) filtered = filtered.filter((f) => filterTiers.includes(f.tier));
    if (filterCategories.length > 0) filtered = filtered.filter((f) => f.categories.some((c) => filterCategories.includes(c)));
    if (filterDistricts.length > 0) filtered = filtered.filter((f) => filterDistricts.includes(f.district));
    if (verifiedOnly) filtered = filtered.filter((f) => f.verified);
    return { count: filtered.length, preview: filtered.slice(0, 5), remaining: Math.max(0, filtered.length - 5) };
  }, [filterTiers, filterCategories, filterDistricts, verifiedOnly]);

  // Stats
  const sentCampaigns = campaigns.filter((c) => c.status === "sent");
  const totalSent = sentCampaigns.reduce((sum, c) => sum + c.recipientCount, 0);
  const avgOpenRate = sentCampaigns.length > 0 ? sentCampaigns.reduce((sum, c) => sum + (c.openRate || 0), 0) / sentCampaigns.length : 0;
  const avgClickRate = sentCampaigns.length > 0 ? sentCampaigns.reduce((sum, c) => sum + (c.clickRate || 0), 0) / sentCampaigns.length : 0;

  const handleCreateCampaign = (status: "draft" | "sent", onClose: () => void) => {
    const now = new Date().toISOString();
    const newCampaign: EmailCampaign = {
      id: `c${campaigns.length + 1}`,
      subject,
      body,
      status,
      recipientFilters: { tiers: filterTiers as ("basic" | "premium" | "business")[], categories: [...filterCategories], districts: [...filterDistricts], verifiedOnly },
      recipientCount: recipientPreview.count,
      sourceServiceId,
      sourceServiceTitle,
      sentAt: status === "sent" ? now : undefined,
      createdAt: now,
      updatedAt: now,
      openRate: status === "sent" ? 42.5 + Math.random() * 20 : undefined,
      clickRate: status === "sent" ? 8.2 + Math.random() * 10 : undefined,
      bounceRate: status === "sent" ? 0.5 + Math.random() * 2 : undefined,
    };
    setCampaigns((prev) => [newCampaign, ...prev]);
    resetForm();
    onClose();
  };

  const handleSendCampaign = (id: string) => {
    const now = new Date().toISOString();
    setCampaigns((prev) =>
      prev.map((c) => c.id === id ? { ...c, status: "sent" as const, sentAt: now, updatedAt: now, openRate: 42.5 + Math.random() * 20, clickRate: 8.2 + Math.random() * 10, bounceRate: 0.5 + Math.random() * 2 } : c)
    );
  };

  const handleToggleFlow = (id: string) => {
    setFlows((prev) => prev.map((f) => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  const handleOpenCreate = () => { resetForm(); createModal.onOpen(); };
  const handleOpenDetail = (campaign: EmailCampaign) => { setSelectedCampaign(campaign); detailModal.onOpen(); };

  const insertVariable = (varKey: string) => {
    setBody((prev) => prev + varKey);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Emailing</h1>
          <p className="text-default-400 text-sm mt-1">Správa emailových kampaní a automatizace</p>
        </div>
        <Button color="primary" startContent={<Plus className="w-4 h-4" />} onPress={handleOpenCreate}>Nová kampaň</Button>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-content1 border border-divider rounded-lg p-4">
          <div className="flex items-center gap-2 text-default-400 text-xs mb-1"><Mail className="w-3.5 h-3.5" />Kampaní celkem</div>
          <p className="text-2xl font-bold text-foreground">{campaigns.length}</p>
        </div>
        <div className="bg-content1 border border-divider rounded-lg p-4">
          <div className="flex items-center gap-2 text-default-400 text-xs mb-1"><Send className="w-3.5 h-3.5" />Odesláno emailů</div>
          <p className="text-2xl font-bold text-foreground">{formatNumber(totalSent)}</p>
        </div>
        <div className="bg-content1 border border-divider rounded-lg p-4">
          <div className="flex items-center gap-2 text-default-400 text-xs mb-1"><MailOpen className="w-3.5 h-3.5" />Prům. otevření</div>
          <p className="text-2xl font-bold text-success">{avgOpenRate.toFixed(1)} %</p>
        </div>
        <div className="bg-content1 border border-divider rounded-lg p-4">
          <div className="flex items-center gap-2 text-default-400 text-xs mb-1"><MousePointerClick className="w-3.5 h-3.5" />Prům. prokliky</div>
          <p className="text-2xl font-bold text-primary">{avgClickRate.toFixed(1)} %</p>
        </div>
      </div>

      {/* Main tabs */}
      <Tabs
        selectedKey={mainTab}
        onSelectionChange={(key) => setMainTab(key as MainTab)}
        variant="underlined"
        classNames={{ tab: "text-default-400 data-[selected=true]:text-foreground", cursor: "bg-primary" }}
        size="lg"
      >
        <Tab key="campaigns" title={<div className="flex items-center gap-2"><Mail size={16} /><span>Kampaně</span></div>} />
        <Tab key="automation" title={<div className="flex items-center gap-2"><Zap size={16} /><span>Automatizace</span></div>} />
        <Tab key="templates" title={<div className="flex items-center gap-2"><FileText size={16} /><span>Šablony</span></div>} />
      </Tabs>

      {/* ── CAMPAIGNS TAB ────────────────────────────────────────── */}
      {mainTab === "campaigns" && (
        <>
          <Tabs
            selectedKey={statusFilter}
            onSelectionChange={(key) => setStatusFilter(key as StatusFilter)}
            variant="solid"
            classNames={{ tabList: "bg-content1 border border-divider", cursor: "bg-content2", tab: "text-default-400 data-[selected=true]:text-foreground" }}
          >
            <Tab key="all" title="Všechny" />
            <Tab key="draft" title="Koncepty" />
            <Tab key="scheduled" title="Naplánované" />
            <Tab key="sent" title="Odeslané" />
          </Tabs>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-divider">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider">Předmět</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider">Příjemců</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider hidden lg:table-cell">Otevření</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider hidden lg:table-cell">Prokliky</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider hidden md:table-cell">Zdroj</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider hidden sm:table-cell">Vytvořeno</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-default-500 uppercase tracking-wider">Akce</th>
                </tr>
              </thead>
              <tbody>
                {filteredCampaigns.map((campaign, index) => {
                  const statusConfig = CAMPAIGN_STATUSES[campaign.status];
                  return (
                    <motion.tr key={campaign.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: index * 0.03 }} className="border-b border-divider/50 hover:bg-content2/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-default-400 shrink-0" />
                          <span className="text-sm font-medium text-foreground line-clamp-1">{campaign.subject}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4"><Chip size="sm" color={statusConfig.color} variant="flat">{statusConfig.label}</Chip></td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-default-400" /><span className="text-sm text-default-300">{campaign.recipientCount}</span></div>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        {campaign.openRate ? (
                          <div className="flex items-center gap-2">
                            <Progress value={campaign.openRate} maxValue={100} color="success" size="sm" className="max-w-[60px]" classNames={{ track: "bg-content2" }} />
                            <span className="text-xs text-success font-medium">{campaign.openRate.toFixed(1)}%</span>
                          </div>
                        ) : <span className="text-xs text-default-400">—</span>}
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        {campaign.clickRate ? (
                          <div className="flex items-center gap-2">
                            <Progress value={campaign.clickRate} maxValue={100} color="primary" size="sm" className="max-w-[60px]" classNames={{ track: "bg-content2" }} />
                            <span className="text-xs text-primary font-medium">{campaign.clickRate.toFixed(1)}%</span>
                          </div>
                        ) : <span className="text-xs text-default-400">—</span>}
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        {campaign.sourceServiceTitle ? <Chip size="sm" variant="flat" color="secondary">{campaign.sourceServiceTitle}</Chip> : <span className="text-xs text-default-400">—</span>}
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell"><span className="text-xs text-default-400">{formatDate(campaign.createdAt)}</span></td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button size="sm" variant="flat" isIconOnly onPress={() => handleOpenDetail(campaign)}><Eye className="w-4 h-4" /></Button>
                          {campaign.status === "draft" && (
                            <Button size="sm" color="primary" variant="flat" startContent={<Send className="w-3.5 h-3.5" />} onPress={() => handleSendCampaign(campaign.id)}>Odeslat</Button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredCampaigns.length === 0 && <div className="text-center py-12 text-default-400">Žádné kampaně v této kategorii.</div>}
        </>
      )}

      {/* ── AUTOMATION TAB ───────────────────────────────────────── */}
      {mainTab === "automation" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-default-400 text-sm">{flows.filter((f) => f.enabled).length} z {flows.length} automatizací aktivních</p>
          </div>
          {flows.map((flow, index) => {
            const triggerIcons: Record<string, React.ReactNode> = {
              new_registration: <UserPlus className="w-5 h-5" />,
              tier_upgrade: <ArrowUpCircle className="w-5 h-5" />,
              scheduled: <Clock className="w-5 h-5" />,
              manual: <Play className="w-5 h-5" />,
            };
            const triggerColors: Record<string, string> = {
              new_registration: "text-blue-400 bg-blue-400/10",
              tier_upgrade: "text-violet-400 bg-violet-400/10",
              scheduled: "text-amber-400 bg-amber-400/10",
              manual: "text-green-400 bg-green-400/10",
            };
            return (
              <motion.div
                key={flow.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`bg-content1 border rounded-lg p-5 ${flow.enabled ? "border-primary/30" : "border-divider opacity-60"}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-foreground">{flow.name}</h3>
                      {flow.enabled && <Chip size="sm" color="success" variant="flat">Aktivní</Chip>}
                    </div>

                    {/* Visual flow */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Trigger */}
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${triggerColors[flow.trigger]}`}>
                        {triggerIcons[flow.trigger]}
                        <span className="text-sm font-medium">{flow.triggerLabel}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-default-400 shrink-0" />
                      {/* Conditions */}
                      <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-content2">
                        <Filter className="w-4 h-4 text-default-400" />
                        <div className="flex flex-wrap gap-1">
                          {flow.conditions.map((cond) => (
                            <Chip key={cond} size="sm" variant="flat" color="default" classNames={{ base: "text-xs" }}>{cond}</Chip>
                          ))}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-default-400 shrink-0" />
                      {/* Action */}
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 text-primary">
                        <Send className="w-4 h-4" />
                        <span className="text-sm">{flow.action.length > 60 ? flow.action.slice(0, 60) + "..." : flow.action}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-xs text-default-400">
                      <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" />{formatNumber(flow.runsCount)} spuštění</span>
                      {flow.lastRun && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Naposledy: {formatDate(flow.lastRun)}</span>}
                    </div>
                  </div>

                  <Switch isSelected={flow.enabled} onValueChange={() => handleToggleFlow(flow.id)} size="sm" color="success" />
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── TEMPLATES TAB ────────────────────────────────────────── */}
      {mainTab === "templates" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: "service_offer", title: "Nabídka služby", desc: "Šablona pro propagaci služeb (3D tisk, marketing, Abethandicap) s automatickým doplněním údajů o službě.", icon: <Sparkles className="w-6 h-6" />, color: "text-primary bg-primary/10", uses: 34 },
            { key: "newsletter", title: "Newsletter", desc: "Měsíční přehled novinek z katalogu — nové firmy, statistiky, připravované akce a tipy.", icon: <FileText className="w-6 h-6" />, color: "text-blue-400 bg-blue-400/10", uses: 12 },
            { key: "event_invite", title: "Pozvánka na akci", desc: "Šablona pro pozvánky na networking eventy, workshopy, semináře a meetupy Podnikatelského klubu.", icon: <Calendar className="w-6 h-6" />, color: "text-amber-400 bg-amber-400/10", uses: 8 },
            { key: "welcome", title: "Uvítací email", desc: "Automatický email pro nové registrace s přehledem výhod katalogu a průvodcem prvními kroky.", icon: <UserPlus className="w-6 h-6" />, color: "text-green-400 bg-green-400/10", uses: 1247 },
            { key: "upgrade", title: "Nabídka upgradu", desc: "Email s nabídkou vyššího tarifu — srovnání výhod, slevový kód a call-to-action.", icon: <ArrowUpCircle className="w-6 h-6" />, color: "text-violet-400 bg-violet-400/10", uses: 892 },
            { key: "custom", title: "Vlastní šablona", desc: "Prázdná šablona pro vlastní obsah. Plná kontrola nad obsahem, formátováním a proměnnými.", icon: <Mail className="w-6 h-6" />, color: "text-default-400 bg-default-400/10", uses: 156 },
          ].map((tmpl, index) => (
            <motion.div
              key={tmpl.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-content1 border border-divider rounded-lg p-5 hover:border-primary/30 transition-colors cursor-pointer"
              onClick={() => { resetForm(); setTemplate(tmpl.key); createModal.onOpen(); }}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${tmpl.color}`}>{tmpl.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{tmpl.title}</h3>
                  <p className="text-xs text-default-400 mt-1 line-clamp-2">{tmpl.desc}</p>
                  <div className="flex items-center gap-2 mt-3 text-xs text-default-500">
                    <Send className="w-3 h-3" />
                    <span>Použito {formatNumber(tmpl.uses)}×</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════ */}
      {/* CREATE CAMPAIGN MODAL                                     */}
      {/* ══════════════════════════════════════════════════════════ */}
      <Modal isOpen={createModal.isOpen} onOpenChange={createModal.onOpenChange} size="4xl" scrollBehavior="inside" classNames={{ base: "bg-content1", header: "border-b border-divider", footer: "border-t border-divider" }}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-bold text-foreground">Nová kampaň</h2>
                </div>
              </ModalHeader>
              <ModalBody>
                <Tabs
                  selectedKey={createTab}
                  onSelectionChange={(key) => setCreateTab(key as CreateTab)}
                  variant="underlined"
                  classNames={{ tab: "text-default-400 data-[selected=true]:text-foreground", cursor: "bg-primary" }}
                >
                  <Tab key="content" title={<div className="flex items-center gap-2"><FileText size={14} />Obsah</div>} />
                  <Tab key="recipients" title={<div className="flex items-center gap-2"><Users size={14} />Příjemci <Chip size="sm" variant="flat">{recipientPreview.count}</Chip></div>} />
                  <Tab key="schedule" title={<div className="flex items-center gap-2"><Clock size={14} />Nastavení</div>} />
                  <Tab key="preview" title={<div className="flex items-center gap-2"><Eye size={14} />Náhled</div>} />
                </Tabs>

                <div className="mt-4">
                  {/* ── Content Tab ──────────────────────────── */}
                  {createTab === "content" && (
                    <div className="space-y-4">
                      <Select label="Šablona" selectedKeys={[template]} onSelectionChange={(keys) => setTemplate(Array.from(keys)[0] as string)} classNames={{ trigger: "bg-content2" }}>
                        {EMAIL_TEMPLATES.map((t) => <SelectItem key={t.key}>{t.label}</SelectItem>)}
                      </Select>
                      <Input label="Předmět emailu" value={subject} onValueChange={setSubject} classNames={{ inputWrapper: "bg-content2" }} />

                      {/* Rich text toolbar */}
                      <div>
                        <label className="text-sm text-default-500 mb-2 block">Obsah emailu</label>
                        <div className="border border-divider rounded-lg overflow-hidden">
                          <div className="flex items-center gap-1 p-2 bg-content2 border-b border-divider flex-wrap">
                            <Tooltip content="Tučné"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><Bold className="w-4 h-4" /></Button></Tooltip>
                            <Tooltip content="Kurzíva"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><Italic className="w-4 h-4" /></Button></Tooltip>
                            <Tooltip content="Podtržené"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><Underline className="w-4 h-4" /></Button></Tooltip>
                            <div className="w-px h-5 bg-divider mx-1" />
                            <Tooltip content="Nadpis 1"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><Heading1 className="w-4 h-4" /></Button></Tooltip>
                            <Tooltip content="Nadpis 2"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><Heading2 className="w-4 h-4" /></Button></Tooltip>
                            <div className="w-px h-5 bg-divider mx-1" />
                            <Tooltip content="Odrážkový seznam"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><List className="w-4 h-4" /></Button></Tooltip>
                            <Tooltip content="Číslovaný seznam"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><ListOrdered className="w-4 h-4" /></Button></Tooltip>
                            <div className="w-px h-5 bg-divider mx-1" />
                            <Tooltip content="Odkaz"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><LinkIcon className="w-4 h-4" /></Button></Tooltip>
                            <Tooltip content="Obrázek"><Button size="sm" variant="light" isIconOnly className="min-w-8 h-8"><Image className="w-4 h-4" /></Button></Tooltip>
                          </div>
                          <Textarea value={body} onValueChange={setBody} minRows={10} classNames={{ inputWrapper: "bg-content1 border-none rounded-none shadow-none" }} placeholder="Napište obsah emailu..." />
                        </div>
                      </div>

                      {/* Template variables */}
                      <div>
                        <label className="text-sm text-default-500 mb-2 block flex items-center gap-2">
                          <Variable className="w-4 h-4" />
                          Proměnné šablony
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {TEMPLATE_VARIABLES.map((v) => (
                            <Tooltip key={v.key} content={`Vloží ${v.label}`}>
                              <Button size="sm" variant="flat" color="secondary" onPress={() => insertVariable(v.key)} startContent={<Copy className="w-3 h-3" />}>
                                {v.key}
                              </Button>
                            </Tooltip>
                          ))}
                        </div>
                      </div>

                      {sourceServiceTitle && (
                        <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm text-default-300">Propojeno se službou: <span className="font-medium text-foreground">{sourceServiceTitle}</span></span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ── Recipients Tab ──────────────────────── */}
                  {createTab === "recipients" && (
                    <div className="space-y-4">
                      <Select label="Tarif" selectionMode="multiple" selectedKeys={new Set(filterTiers)} onSelectionChange={(keys) => setFilterTiers(Array.from(keys) as string[])} classNames={{ trigger: "bg-content2" }}>
                        <SelectItem key="basic">{TIER_LABELS.basic.label}</SelectItem>
                        <SelectItem key="premium">{TIER_LABELS.premium.label}</SelectItem>
                        <SelectItem key="business">{TIER_LABELS.business.label}</SelectItem>
                      </Select>
                      <Select label="Kategorie" selectionMode="multiple" selectedKeys={new Set(filterCategories)} onSelectionChange={(keys) => setFilterCategories(Array.from(keys) as string[])} classNames={{ trigger: "bg-content2" }}>
                        {CATEGORIES.map((cat) => <SelectItem key={cat}>{cat}</SelectItem>)}
                      </Select>
                      <Select label="Okres" selectionMode="multiple" selectedKeys={new Set(filterDistricts)} onSelectionChange={(keys) => setFilterDistricts(Array.from(keys) as string[])} classNames={{ trigger: "bg-content2" }}>
                        {DISTRICTS.map((d) => <SelectItem key={d}>{d}</SelectItem>)}
                      </Select>
                      <Checkbox isSelected={verifiedOnly} onValueChange={setVerifiedOnly}>
                        <span className="text-sm text-default-300">Pouze ověřené firmy</span>
                      </Checkbox>

                      {/* Recipient preview */}
                      <div className="bg-content2 rounded-lg p-4">
                        <div className="text-4xl font-bold text-foreground mb-1">{recipientPreview.count}</div>
                        <p className="text-sm text-default-400 mb-3">odpovídajících firem</p>
                        <div className="flex flex-wrap gap-2">
                          {recipientPreview.preview.map((firm) => (
                            <Chip key={firm.id} size="sm" variant="flat" color="secondary">{firm.name}</Chip>
                          ))}
                          {recipientPreview.remaining > 0 && <Chip size="sm" variant="flat" color="default">+{recipientPreview.remaining} dalších</Chip>}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Schedule Tab ────────────────────────── */}
                  {createTab === "schedule" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-3">Odeslání</h3>
                        <div className="space-y-3">
                          <div
                            className={`p-4 rounded-lg border cursor-pointer transition-colors ${scheduleType === "now" ? "border-primary bg-primary/5" : "border-divider hover:border-default-300"}`}
                            onClick={() => setScheduleType("now")}
                          >
                            <div className="flex items-center gap-3">
                              <Send className={`w-5 h-5 ${scheduleType === "now" ? "text-primary" : "text-default-400"}`} />
                              <div>
                                <p className="font-medium text-foreground">Odeslat ihned</p>
                                <p className="text-xs text-default-400">Email bude odeslán okamžitě po vytvoření</p>
                              </div>
                            </div>
                          </div>
                          <div
                            className={`p-4 rounded-lg border cursor-pointer transition-colors ${scheduleType === "scheduled" ? "border-primary bg-primary/5" : "border-divider hover:border-default-300"}`}
                            onClick={() => setScheduleType("scheduled")}
                          >
                            <div className="flex items-center gap-3">
                              <Clock className={`w-5 h-5 ${scheduleType === "scheduled" ? "text-primary" : "text-default-400"}`} />
                              <div>
                                <p className="font-medium text-foreground">Naplánovat</p>
                                <p className="text-xs text-default-400">Nastavte datum a čas odeslání</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-3">Tracking</h3>
                        <div className="bg-content2 rounded-lg p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MailOpen className="w-4 h-4 text-default-400" />
                              <span className="text-sm text-default-300">Sledovat otevření</span>
                            </div>
                            <Switch defaultSelected size="sm" color="success" />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MousePointerClick className="w-4 h-4 text-default-400" />
                              <span className="text-sm text-default-300">Sledovat prokliky</span>
                            </div>
                            <Switch defaultSelected size="sm" color="success" />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 text-default-400" />
                              <span className="text-sm text-default-300">Detekce bounce</span>
                            </div>
                            <Switch defaultSelected size="sm" color="success" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Preview Tab ─────────────────────────── */}
                  {createTab === "preview" && (
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-6 max-w-xl mx-auto border">
                        {/* Email preview */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">ČP</div>
                            <div>
                              <p className="font-medium text-gray-900 text-sm">ČeskéProdukty.cz</p>
                              <p className="text-xs text-gray-500">noreply@ceskeprodukty.cz</p>
                            </div>
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg">{subject || "Předmět emailu"}</h3>
                          <div className="text-gray-700 text-sm whitespace-pre-line leading-relaxed">{body || "Obsah emailu..."}</div>
                          <div className="pt-4 border-t border-gray-200 text-center">
                            <p className="text-xs text-gray-400">ČeskéProdukty.cz | Vševid holding s.r.o.</p>
                            <p className="text-xs text-gray-400">Ke Koulce 462/1, Praha 5 – Smíchov, 150 00</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-center text-xs text-default-400">
                        Tento email obdrží {recipientPreview.count} příjemců
                      </div>
                    </div>
                  )}
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="default" variant="flat" onPress={onClose}>Zrušit</Button>
                <Button color="default" variant="flat" isDisabled={!subject.trim() || !body.trim()} onPress={() => handleCreateCampaign("draft", onClose)} startContent={<FileText className="w-4 h-4" />}>
                  Uložit koncept
                </Button>
                <Button color="primary" isDisabled={!subject.trim() || !body.trim() || recipientPreview.count === 0} onPress={() => handleCreateCampaign("sent", onClose)} startContent={<Send className="w-4 h-4" />}>
                  Odeslat ({recipientPreview.count})
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* DETAIL MODAL                                              */}
      {/* ══════════════════════════════════════════════════════════ */}
      <Modal isOpen={detailModal.isOpen} onOpenChange={detailModal.onOpenChange} size="2xl" scrollBehavior="inside" classNames={{ base: "bg-content1", header: "border-b border-divider", footer: "border-t border-divider" }}>
        <ModalContent>
          {(onClose) =>
            selectedCampaign && (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">{selectedCampaign.subject}</h2>
                  </div>
                  <div className="ml-8"><Chip size="sm" color={CAMPAIGN_STATUSES[selectedCampaign.status].color} variant="flat">{CAMPAIGN_STATUSES[selectedCampaign.status].label}</Chip></div>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-6">
                    {/* Analytics for sent campaigns */}
                    {selectedCampaign.status === "sent" && selectedCampaign.openRate && (
                      <div>
                        <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Výkon kampaně</h3>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="bg-content2 rounded-lg p-3 text-center">
                            <MailOpen className="w-5 h-5 text-success mx-auto mb-1" />
                            <p className="text-lg font-bold text-success">{selectedCampaign.openRate.toFixed(1)}%</p>
                            <p className="text-xs text-default-400">Otevření</p>
                          </div>
                          <div className="bg-content2 rounded-lg p-3 text-center">
                            <MousePointerClick className="w-5 h-5 text-primary mx-auto mb-1" />
                            <p className="text-lg font-bold text-primary">{selectedCampaign.clickRate?.toFixed(1)}%</p>
                            <p className="text-xs text-default-400">Prokliky</p>
                          </div>
                          <div className="bg-content2 rounded-lg p-3 text-center">
                            <AlertCircle className="w-5 h-5 text-warning mx-auto mb-1" />
                            <p className="text-lg font-bold text-warning">{selectedCampaign.bounceRate?.toFixed(1)}%</p>
                            <p className="text-xs text-default-400">Bounce</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Obsah</h3>
                      <div className="bg-content2 rounded-lg p-4">
                        <p className="text-default-300 text-sm whitespace-pre-line leading-relaxed">{selectedCampaign.body}</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Filtry příjemců</h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-3">
                        {selectedCampaign.recipientFilters.tiers.length > 0 && (
                          <div>
                            <span className="text-xs text-default-400 block mb-1">Tarify</span>
                            <div className="flex flex-wrap gap-1.5">{selectedCampaign.recipientFilters.tiers.map((tier) => <Chip key={tier} size="sm" variant="flat" color={TIER_LABELS[tier].color}>{TIER_LABELS[tier].label}</Chip>)}</div>
                          </div>
                        )}
                        {selectedCampaign.recipientFilters.categories.length > 0 && (
                          <div>
                            <span className="text-xs text-default-400 block mb-1">Kategorie</span>
                            <div className="flex flex-wrap gap-1.5">{selectedCampaign.recipientFilters.categories.map((cat) => <Chip key={cat} size="sm" variant="flat" color="secondary">{cat}</Chip>)}</div>
                          </div>
                        )}
                        {selectedCampaign.recipientFilters.districts.length > 0 && (
                          <div>
                            <span className="text-xs text-default-400 block mb-1">Okresy</span>
                            <div className="flex flex-wrap gap-1.5">{selectedCampaign.recipientFilters.districts.map((d) => <Chip key={d} size="sm" variant="flat" color="default">{d}</Chip>)}</div>
                          </div>
                        )}
                        {selectedCampaign.recipientFilters.verifiedOnly && <Chip size="sm" variant="flat" color="success">Pouze ověřené</Chip>}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-default-500 uppercase tracking-wider mb-2">Statistiky</h3>
                      <div className="bg-content2 rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between"><span className="text-default-400 text-sm">Počet příjemců</span><span className="text-foreground text-sm font-bold">{selectedCampaign.recipientCount}</span></div>
                        <div className="flex items-center justify-between"><span className="text-default-400 text-sm">Vytvořeno</span><span className="text-foreground text-sm">{formatDateTime(selectedCampaign.createdAt)}</span></div>
                        {selectedCampaign.sentAt && <div className="flex items-center justify-between"><span className="text-default-400 text-sm">Odesláno</span><span className="text-foreground text-sm">{formatDateTime(selectedCampaign.sentAt)}</span></div>}
                        {selectedCampaign.scheduledAt && <div className="flex items-center justify-between"><span className="text-default-400 text-sm">Naplánováno</span><span className="text-foreground text-sm">{formatDateTime(selectedCampaign.scheduledAt)}</span></div>}
                      </div>
                    </div>
                    {selectedCampaign.sourceServiceTitle && (
                      <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-sm text-default-300">Propojeno se službou: <span className="font-medium text-foreground">{selectedCampaign.sourceServiceTitle}</span></span>
                      </div>
                    )}
                  </div>
                </ModalBody>
                <ModalFooter>
                  {selectedCampaign.status === "draft" && <Button color="primary" variant="flat" startContent={<Send className="w-4 h-4" />} onPress={() => { handleSendCampaign(selectedCampaign.id); onClose(); }}>Odeslat</Button>}
                  <Button color="default" variant="flat" onPress={onClose}>Zavřít</Button>
                </ModalFooter>
              </>
            )
          }
        </ModalContent>
      </Modal>
    </motion.div>
  );
}

export default function EmailingPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-12"><span className="text-default-400">Načítání...</span></div>}>
      <EmailingContent />
    </Suspense>
  );
}
