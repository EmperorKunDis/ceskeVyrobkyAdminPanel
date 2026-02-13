"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  UserPlus,
  Package,
  ShoppingCart,
  Newspaper,
  Mail,
  BarChart3,
  ArrowLeft,
  X,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  LayoutDashboard,
  Building2,
  UserPlus,
  Package,
  ShoppingCart,
  Newspaper,
  Mail,
  BarChart3,
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-content1 border-r border-divider transition-transform duration-200 md:translate-x-0 md:static md:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex h-24 items-center justify-between px-5 border-b border-divider">
          <Logo size="md" />
          <button
            onClick={onClose}
            className="md:hidden p-1 rounded-md text-default-400 hover:text-foreground hover:bg-content2"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-default-400 hover:text-foreground hover:bg-content2"
                )}
              >
                {Icon && <Icon size={20} />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom link */}
        <div className="px-3 py-4 border-t border-divider">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-default-400 hover:text-foreground hover:bg-content2 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Zpět na web</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
