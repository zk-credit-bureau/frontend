"use client";

import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { MobileNav } from "@/components/layout/mobile-nav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell>
      {children}
      <MobileNav />
    </AppShell>
  );
}
