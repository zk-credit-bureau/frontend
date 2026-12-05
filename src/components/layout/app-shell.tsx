"use client";

import { type ReactNode } from "react";
import { useSidebar } from "@/hooks/use-sidebar";
import { Sidebar } from "./sidebar";
import { Header } from "./header";

interface AppShellProps {
  children: ReactNode;
  walletButton?: ReactNode;
  notificationButton?: ReactNode;
}

function AppShell({ children, walletButton, notificationButton }: AppShellProps) {
  const { isOpen, isCollapsed, open, close, toggleCollapse } = useSidebar();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Sidebar
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
        isOpen={isOpen}
        onClose={close}
      />
      <Header
        onMenuClick={open}
        walletButton={walletButton}
        notificationButton={notificationButton}
        isCollapsed={isCollapsed}
      />
      <main
        className={`
          pt-16 min-h-screen transition-all duration-300
          ${isCollapsed ? "lg:ml-[72px]" : "lg:ml-[260px]"}
        `}
      >
        <div className="p-4 lg:p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

export { AppShell, type AppShellProps };
