"use client";

import { Menu, Search, Bell } from "lucide-react";
import {
  Input,
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Badge,
} from "@heroui/react";
import { ThemeToggle } from "@/components/shared/theme-toggle";

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-divider bg-content1/80 backdrop-blur-md px-4 md:px-6">
      {/* Mobile menu button */}
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-md text-default-400 hover:text-foreground hover:bg-content2"
      >
        <Menu size={22} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md">
        <Input
          placeholder="Hledat..."
          startContent={<Search size={18} className="text-default-400" />}
          size="sm"
          variant="bordered"
          classNames={{
            inputWrapper: "bg-content2/50 border-default-300",
          }}
        />
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Theme toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <Badge content="" color="danger" shape="circle" size="sm" placement="top-right">
          <button className="p-2 rounded-md text-default-400 hover:text-foreground hover:bg-content2">
            <Bell size={20} />
          </button>
        </Badge>

        {/* User dropdown */}
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              as="button"
              size="sm"
              name="Admin"
              className="cursor-pointer"
              color="primary"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="User menu">
            <DropdownItem key="profile">Profil</DropdownItem>
            <DropdownItem key="settings">Nastavení</DropdownItem>
            <DropdownItem key="logout" color="danger" className="text-danger">
              Odhlásit se
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    </header>
  );
}
