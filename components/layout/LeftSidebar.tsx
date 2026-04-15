"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpenText,
  BriefcaseBusiness,
  Gauge,
  ListChecks,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/store";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/markets", label: "Markets", icon: BarChart3 },
  { href: "/watchlists", label: "Watchlists", icon: ListChecks },
  { href: "/portfolio", label: "Portfolio", icon: BriefcaseBusiness },
  { href: "/journal", label: "Journal", icon: BookOpenText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function LeftSidebar() {
  const pathname = usePathname();
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  return (
    <aside
      className={cn(
        "flex h-full w-72 flex-col border-r border-hover-bg bg-secondary-bg transition-all duration-200 lg:w-64",
        isSidebarOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 lg:translate-x-0 lg:opacity-100",
      )}
      aria-label="Primary navigation"
    >
      <div className="flex items-center justify-between border-b border-hover-bg px-4 py-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
          Navigation
        </h2>
        <button
          type="button"
          onClick={toggleSidebar}
          className="rounded-md px-2 py-1 text-xs text-text-secondary hover:bg-hover-bg lg:hidden"
          aria-label="Close sidebar"
        >
          Close
        </button>
      </div>
      <nav className="flex-1 space-y-2 p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-hover-bg text-text-primary"
                  : "text-text-secondary hover:bg-hover-bg hover:text-text-primary",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
