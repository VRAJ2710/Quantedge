"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightRail } from "@/components/layout/RightRail";
import { TopBar } from "@/components/layout/TopBar";
import { useUIStore } from "@/lib/store";

type MainLayoutProps = {
  children: ReactNode;
};

export function MainLayout({ children }: MainLayoutProps) {
  const pathname = usePathname();
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);

  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-deep-navy text-text-primary">
      <TopBar />
      <div className="mx-auto flex h-[calc(100vh-64px)] max-w-[1800px]">
        <aside
          className={`${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          } fixed z-30 h-[calc(100vh-64px)] w-64 border-r border-hover-bg bg-secondary-bg transition-transform md:static md:block`}
          aria-label="Left navigation sidebar"
        >
          <LeftSidebar />
        </aside>
        <main className="flex-1 overflow-auto p-4 md:p-6" aria-label="Main workspace">
          {children}
        </main>
        <aside
          className="hidden w-80 border-l border-hover-bg bg-secondary-bg xl:block"
          aria-label="Right intelligence rail"
        >
          <RightRail />
        </aside>
      </div>
    </div>
  );
}
