"use client";

import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import {
  Building2,
  ArrowUpCircle,
  UserPlus,
  CheckCircle2,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { kpiData, activities } from "@/lib/mock-data/analytics";
import { getRelativeTime } from "@/lib/utils";

const activityIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2,
  ArrowUpCircle,
  UserPlus,
  CheckCircle2,
  Trophy,
};

const activityColorMap: Record<string, string> = {
  firm_added: "text-blue-400 bg-blue-400/10",
  firm_upgraded: "text-violet-400 bg-violet-400/10",
  registration_pending: "text-cyan-400 bg-cyan-400/10",
  registration_approved: "text-green-400 bg-green-400/10",
  service_completed: "text-emerald-400 bg-emerald-400/10",
  milestone: "text-amber-400 bg-amber-400/10",
};

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">ČeskéProdukty.cz — Přehled platformy</h1>
        <p className="text-sm text-default-400 mt-1">Administrace katalogu českých výrobců a služeb</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity feed */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Poslední aktivita</h2>
          <div className="space-y-3">
            {activities.map((activity) => {
              const Icon = activityIconMap[activity.icon];
              const colorClasses = activityColorMap[activity.type] ?? "text-default-400 bg-default-400/10";
              const [textColor, bgColor] = colorClasses.split(" ");

              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 rounded-lg border border-divider bg-content1 p-4"
                >
                  <div className={`flex-shrink-0 rounded-lg p-2 ${bgColor}`}>
                    {Icon && <Icon size={18} className={textColor} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{activity.title}</p>
                    <p className="text-xs text-default-400 mt-0.5">{activity.description}</p>
                  </div>
                  <span className="text-xs text-default-500 whitespace-nowrap flex-shrink-0">
                    {getRelativeTime(activity.timestamp)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick actions */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Rychlé akce</h2>
          <div className="space-y-3">
            <Button
              as={Link}
              href="/dashboard/registrations"
              variant="bordered"
              className="w-full justify-start border-default-300 text-foreground"
              startContent={<UserPlus size={18} />}
            >
              Schválit registraci
            </Button>
            <Button
              as={Link}
              href="/dashboard/catalog"
              variant="bordered"
              className="w-full justify-start border-default-300 text-foreground"
              startContent={<Building2 size={18} />}
            >
              Prohlédnout katalog
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
