"use client";

import { Card, CardBody } from "@heroui/react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { formatNumber, formatCurrency, formatPercentage } from "@/lib/utils";
import type { KpiData } from "@/lib/types";

const formatters: Record<KpiData["format"], (v: number) => string> = {
  number: formatNumber,
  currency: formatCurrency,
  percentage: formatPercentage,
  rating: (v: number) => `${v.toFixed(1)} / 5`,
};

export function KpiCard({ label, value, change, changeLabel, format }: KpiData) {
  const formatted = formatters[format](value);
  const isPositive = change >= 0;

  return (
    <Card className="bg-content1 border border-divider">
      <CardBody className="p-5">
        <p className="text-sm text-default-400 mb-1">{label}</p>
        <p className="text-2xl font-bold text-foreground mb-2">{formatted}</p>
        <div className="flex items-center gap-1.5 text-xs">
          {isPositive ? (
            <TrendingUp size={14} className="text-green-400" />
          ) : (
            <TrendingDown size={14} className="text-red-400" />
          )}
          <span className={isPositive ? "text-green-400" : "text-red-400"}>
            {isPositive ? "+" : ""}
            {change}%
          </span>
          <span className="text-default-500">{changeLabel}</span>
        </div>
      </CardBody>
    </Card>
  );
}
