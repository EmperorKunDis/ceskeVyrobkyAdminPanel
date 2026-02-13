"use client";

import { Card, CardBody, CardHeader } from "@heroui/react";
import { Building2, Users, Eye, Star } from "lucide-react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { analyticsData, kpiData, firms } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

const CHART_COLORS = {
  blue: "#3b82f6",
  green: "#10b981",
  purple: "#8b5cf6",
  amber: "#f59e0b",
  red: "#ef4444",
};

const TABLE_COLORS = [
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
  "#f97316",
  "#14b8a6",
  "#a78bfa",
  "#fb923c",
  "#22d3ee",
  "#f472b6",
  "#84cc16",
  "#e879f9",
];

const tooltipStyle = {
  contentStyle: {
    backgroundColor: "#1f2937",
    border: "1px solid #374151",
    borderRadius: "8px",
  },
  labelStyle: { color: "#e5e7eb" },
};

const summaryMetrics = [
  {
    label: "Celkem firem",
    value: firms.length,
    icon: Building2,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    label: "Denní návštěvníci",
    value: kpiData[1].value,
    icon: Users,
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    label: "Registr. zákazníci",
    value: kpiData[2].value,
    icon: Eye,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    label: "BUSINESS tier",
    value: analyticsData.tierBreakdown[2].value,
    icon: Star,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
];

export default function AnalyticsPage() {
  const categoryTotal = analyticsData.categoryStats.reduce(
    (sum, c) => sum + c.count,
    0
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Analytika</h1>

      {/* Summary metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryMetrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card className="bg-content1 border border-divider">
              <CardBody className="p-5 flex flex-row items-center gap-4">
                <div className={`p-3 rounded-xl ${metric.bg}`}>
                  <metric.icon size={22} className={metric.color} />
                </div>
                <div>
                  <p className="text-sm text-default-400">{metric.label}</p>
                  <p className="text-xl font-bold text-foreground">
                    {formatNumber(metric.value)}
                  </p>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Visitor Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="bg-content1 border border-divider">
            <CardHeader className="pb-0">
              <h2 className="text-lg font-semibold text-foreground">Návštěvnost</h2>
            </CardHeader>
            <CardBody>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={analyticsData.visitorStats}>
                  <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    axisLine={{ stroke: "#374151" }}
                  />
                  <YAxis
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    axisLine={{ stroke: "#374151" }}
                    tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    {...tooltipStyle}
                    formatter={
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      (value: any) => [formatNumber(Number(value))]
                    }
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    name="Návštěvníci"
                    stroke={CHART_COLORS.blue}
                    strokeWidth={2}
                    dot={{ fill: CHART_COLORS.blue, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="pageViews"
                    name="Zobrazení stránek"
                    stroke={CHART_COLORS.green}
                    strokeWidth={2}
                    dot={{ fill: CHART_COLORS.green, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </motion.div>

        {/* Tier Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="bg-content1 border border-divider">
            <CardHeader className="pb-0">
              <h2 className="text-lg font-semibold text-foreground">
                Distribuce tierů
              </h2>
            </CardHeader>
            <CardBody className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={analyticsData.tierBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }) => `${name} ${value}`}
                    labelLine={{ stroke: "#6b7280" }}
                  >
                    {analyticsData.tierBreakdown.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    {...tooltipStyle}
                    formatter={
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      (value: any) => [formatNumber(Number(value)), "Firem"]
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Category Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card className="bg-content1 border border-divider">
            <CardHeader className="pb-0">
              <h2 className="text-lg font-semibold text-foreground">
                Firmy dle kategorií (top 15)
              </h2>
            </CardHeader>
            <CardBody>
              <ResponsiveContainer width="100%" height={500}>
                <BarChart
                  data={analyticsData.categoryStats}
                  layout="vertical"
                  margin={{ left: 20 }}
                >
                  <CartesianGrid
                    stroke="#374151"
                    strokeDasharray="3 3"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    axisLine={{ stroke: "#374151" }}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    tick={{ fill: "#9ca3af", fontSize: 11 }}
                    axisLine={{ stroke: "#374151" }}
                    width={180}
                  />
                  <Tooltip
                    {...tooltipStyle}
                    formatter={
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      (value: any) => [formatNumber(Number(value))]
                    }
                  />
                  <Legend />
                  <Bar
                    dataKey="count"
                    name="Firem"
                    fill={CHART_COLORS.blue}
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </motion.div>

        {/* District Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Card className="bg-content1 border border-divider">
            <CardHeader className="pb-0">
              <h2 className="text-lg font-semibold text-foreground">
                Firmy dle okresů (top 15)
              </h2>
            </CardHeader>
            <CardBody>
              <ResponsiveContainer width="100%" height={500}>
                <BarChart
                  data={analyticsData.districtStats}
                  layout="vertical"
                  margin={{ left: 20 }}
                >
                  <CartesianGrid
                    stroke="#374151"
                    strokeDasharray="3 3"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    axisLine={{ stroke: "#374151" }}
                  />
                  <YAxis
                    type="category"
                    dataKey="district"
                    tick={{ fill: "#9ca3af", fontSize: 11 }}
                    axisLine={{ stroke: "#374151" }}
                    width={140}
                  />
                  <Tooltip
                    {...tooltipStyle}
                    formatter={
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      (value: any) => [formatNumber(Number(value))]
                    }
                  />
                  <Legend />
                  <Bar
                    dataKey="firms"
                    name="Firem"
                    fill={CHART_COLORS.purple}
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* Category breakdown table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
      >
        <Card className="bg-content1 border border-divider">
          <CardHeader className="pb-0">
            <h2 className="text-lg font-semibold text-foreground">
              Rozložení kategorií
            </h2>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-divider">
                    <th className="text-left py-3 px-4 text-default-400 font-medium">
                      Kategorie
                    </th>
                    <th className="text-right py-3 px-4 text-default-400 font-medium">
                      Počet firem
                    </th>
                    <th className="text-right py-3 px-4 text-default-400 font-medium">
                      Podíl (%)
                    </th>
                    <th className="text-left py-3 px-4 text-default-400 font-medium w-1/3">
                      Vizualizace
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.categoryStats.map((cat, i) => {
                    const percentage = (cat.count / categoryTotal) * 100;
                    const color = TABLE_COLORS[i % TABLE_COLORS.length];
                    return (
                      <tr
                        key={cat.category}
                        className="border-b border-divider/50 last:border-0"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full shrink-0"
                              style={{ backgroundColor: color }}
                            />
                            <span className="text-foreground">{cat.category}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right text-foreground font-medium">
                          {cat.count}
                        </td>
                        <td className="py-3 px-4 text-right text-foreground font-medium">
                          {percentage.toFixed(1)} %
                        </td>
                        <td className="py-3 px-4">
                          <div className="w-full bg-content2 rounded-full h-2">
                            <div
                              className="h-2 rounded-full transition-all"
                              style={{
                                width: `${percentage}%`,
                                backgroundColor: color,
                              }}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </motion.div>
    </div>
  );
}
