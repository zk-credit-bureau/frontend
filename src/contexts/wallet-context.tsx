"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { connectWallet as freighterConnect } from "@/lib/stellar";

type Network = "TESTNET" | "MAINNET" | "FUTURENET";

interface WalletState {
  address: string | null;
  connected: boolean;
  connecting: boolean;
  network: Network;
  error: string | null;
}

interface WalletContextValue extends WalletState {
  connect: () => Promise<void>;
  disconnect: () => void;
  clearError: () => void;
}

const WalletContext = createContext<WalletContextValue | null>(null);

const STORAGE_KEY = "zkCreditBureau_wallet";

function WalletProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WalletState>({
    address: null,
    connected: false,
    connecting: false,
    network: "TESTNET",
    error: null,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { address: string; network: Network };
        setState((prev) => ({
          ...prev,
          address: parsed.address,
          connected: true,
          network: parsed.network,
        }));
      }
    } catch {
      // localStorage unavailable
    }
  }, []);

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, connecting: true, error: null }));
    try {
      const { address } = await freighterConnect();
      const network: Network = "TESTNET";
      setState({
        address,
        connected: true,
        connecting: false,
        network,
        error: null,
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ address, network }));
      } catch {
        // localStorage unavailable
      }
    } catch (err) {
      setState((prev) => ({
        ...prev,
        connecting: false,
        error: err instanceof Error ? err.message : "Failed to connect wallet",
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({
      address: null,
      connected: false,
      connecting: false,
      network: "TESTNET",
      error: null,
    });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // localStorage unavailable
    }
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return (
    <WalletContext.Provider
      value={{ ...state, connect, disconnect, clearError }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export { WalletContext, WalletProvider, type WalletContextValue, type Network };
