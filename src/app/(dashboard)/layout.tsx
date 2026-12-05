"use client";

import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Footer } from "@/components/layout/footer";
import { WalletProvider } from "@/contexts/wallet-context";
import { AuthProvider } from "@/contexts/auth-context";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <WalletProvider>
        <AppShell>
          <div className="flex flex-col min-h-[calc(100vh-4rem)]">
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {children}
            </main>
            <Footer />
          </div>
          <MobileNav />
        </AppShell>
      </WalletProvider>
    </AuthProvider>
  );
}
