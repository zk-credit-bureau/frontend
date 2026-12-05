"use client";

import { useState, useEffect, useCallback } from "react";
import { getBalance } from "@/lib/stellar";
import { useWallet } from "./use-wallet";

interface UseBalanceReturn {
  balance: string | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

function useStellarBalance(): UseBalanceReturn {
  const { address, connected } = useWallet();
  const [balance, setBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBalance = useCallback(async () => {
    if (!address || !connected) {
      setBalance(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const bal = await getBalance(address);
      setBalance(bal);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch balance");
    } finally {
      setLoading(false);
    }
  }, [address, connected]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  return { balance, loading, error, refresh: fetchBalance };
}

export { useStellarBalance };
