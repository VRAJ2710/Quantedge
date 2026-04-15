"use client";

import { Bell, Menu, Search, Settings, UserCircle } from "lucide-react";
import { useUIStore } from "@/lib/store";
import { AssetSearch } from "@/components/asset/AssetSearch";

export function TopBar() {
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  return (
    <header className="h-16 border-b border-hover-bg bg-secondary-bg px-3 sm:px-4">
      <div className="mx-auto flex h-full max-w-[1800px] items-center gap-3">
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hover-bg bg-card-bg text-text-primary transition hover:bg-hover-bg lg:hidden"
          aria-label="Toggle sidebar"
          onClick={toggleSidebar}
          aria-expanded={isSidebarOpen}
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="min-w-[150px]">
          <p className="text-sm font-semibold tracking-wide text-text-primary">
            QuantEdge v2
          </p>
          <p className="text-xs text-text-muted">Chart-first terminal</p>
        </div>
        <div className="hidden flex-1 md:block">
          <AssetSearch compact />
        </div>
        <nav className="ml-auto flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hover-bg bg-card-bg text-text-primary transition hover:bg-hover-bg md:hidden"
            aria-label="Open search"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hover-bg bg-card-bg text-info transition hover:bg-hover-bg"
            aria-label="View alerts"
          >
            <Bell className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hover-bg bg-card-bg text-text-primary transition hover:bg-hover-bg"
            aria-label="Settings"
          >
            <Settings className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hover-bg bg-card-bg text-text-primary transition hover:bg-hover-bg"
            aria-label="User menu"
          >
            <UserCircle className="h-5 w-5" />
          </button>
        </nav>
      </div>
    </header>
  );
}
