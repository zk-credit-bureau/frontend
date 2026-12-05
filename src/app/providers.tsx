"use client";

import type { ReactNode } from "react";
import { WalletProvider } from "@/contexts/wallet-context";
import { ToastProvider } from "@/components/ui/toast";

function Providers({ children }: { children: ReactNode }) {
  return (
    <WalletProvider>
      <ToastProvider>
        {children}
      </ToastProvider>
    </WalletProvider>
  );
}

export { Providers };
