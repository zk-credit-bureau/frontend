"use client";

import { useContext } from "react";
import { WalletContext, type WalletContextValue } from "@/contexts/wallet-context";

function useWallet(): WalletContextValue {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error("useWallet must be used within WalletProvider");
  }
  return ctx;
}

export { useWallet };
