import { Chip } from "@heroui/react";

interface StatusConfig {
  label: string;
  color: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
}

interface StatusChipProps {
  status: string;
  config: Record<string, StatusConfig>;
  size?: "sm" | "md" | "lg";
}

export function StatusChip({ status, config, size = "sm" }: StatusChipProps) {
  const cfg = config[status];
  if (!cfg) return null;

  return (
    <Chip color={cfg.color} size={size} variant="flat">
      {cfg.label}
    </Chip>
  );
}
