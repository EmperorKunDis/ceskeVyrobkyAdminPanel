"use client";

import { useState } from "react";
import { Button, Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Facebook, Instagram, Youtube, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Firmy a služby", href: "/katalog" },
  { label: "České výrobky", href: "/obchod" },
  { label: "Aktuality", href: "/aktuality" },
  { label: "Kontakt", href: "/kontakt" },
];

const FOOTER_LINKS = [
  { label: "České firmy", href: "/katalog" },
  { label: "Obchod", href: "/obchod" },
  { label: "Aktuality", href: "/aktuality" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Registrace firmy", href: "/dashboard/registrations" },
];

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navbar */}
      <Navbar
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
        maxWidth="xl"
        classNames={{
          base: "absolute top-0 left-0 right-0 z-50 bg-transparent",
          wrapper: "px-6",
        }}
      >
        <NavbarBrand>
          <Link href="/">
            <Logo size="md" />
          </Link>
        </NavbarBrand>

        <NavbarContent className="hidden md:flex gap-6" justify="center">
          {NAV_LINKS.map((link) => (
            <NavbarItem key={link.href} isActive={pathname === link.href}>
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-blue-300",
                  pathname === link.href ? "text-white font-semibold" : "text-white/80"
                )}
              >
                {link.label}
              </Link>
            </NavbarItem>
          ))}
        </NavbarContent>

        <NavbarContent justify="end" className="gap-2">
          <NavbarItem className="hidden sm:flex">
            <ThemeToggle />
          </NavbarItem>
          <NavbarItem>
            <Button
              as={Link}
              href="/dashboard"
              variant="bordered"
              radius="full"
              size="sm"
              className="font-semibold text-white border-white/50 hover:bg-white/10"
            >
              Přihlásit se
            </Button>
          </NavbarItem>
          <NavbarMenuToggle className="md:hidden" />
        </NavbarContent>

        <NavbarMenu className="bg-background/95 backdrop-blur-lg pt-4">
          {NAV_LINKS.map((link) => (
            <NavbarMenuItem key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "w-full text-lg py-2 block",
                  pathname === link.href ? "text-primary font-semibold" : "text-default-500"
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            </NavbarMenuItem>
          ))}
          <NavbarMenuItem>
            <div className="pt-2">
              <ThemeToggle />
            </div>
          </NavbarMenuItem>
        </NavbarMenu>
      </Navbar>

      {/* Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-content2 bg-content1">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <Logo size="lg" />
              <p className="mt-4 text-sm text-default-400 leading-relaxed">
                30 let podpory českých firem a produktů. Sociální podnik zaměstnávající osoby se zdravotním postižením.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Navigace</h4>
              <ul className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-default-400 hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Kontakt</h4>
              <div className="space-y-2 text-sm text-default-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+420 776 187 197</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>obchod@ceskeprodukty.cz</span>
                </div>
                <p>Lannova 8, 110 00 Praha 1</p>
                <div className="flex gap-3 pt-2">
                  <a href="https://facebook.com/ceskeproduktycz" target="_blank" rel="noopener noreferrer" className="text-default-400 hover:text-primary transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="https://instagram.com/ceskeproduktycz" target="_blank" rel="noopener noreferrer" className="text-default-400 hover:text-primary transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="https://youtube.com/@vsevidholding8256" target="_blank" rel="noopener noreferrer" className="text-default-400 hover:text-primary transition-colors">
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-divider text-center text-xs text-default-400">
            &copy; {new Date().getFullYear()} Vševid holding s.r.o. (IČO: 17012562) — ČeskéProdukty.cz. Vytvořeno pracovníky Abethandicap.com
          </div>
        </div>
      </footer>
    </div>
  );
}
