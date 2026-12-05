"use client";

import { useWallet } from "@/hooks/use-wallet";
import type { Network } from "@/contexts/wallet-context";

const networkStyles: Record<Network, { bg: string; dot: string; label: string }> = {
  TESTNET: {
    bg: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    dot: "bg-amber-500",
    label: "Testnet",
  },
  MAINNET: {
    bg: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    dot: "bg-emerald-500",
    label: "Mainnet",
  },
  FUTURENET: {
    bg: "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    dot: "bg-purple-500",
    label: "Futurenet",
  },
};

function NetworkBadge({ className = "" }: { className?: string }) {
  const { network, connected } = useWallet();

  if (!connected) return null;

  const style = networkStyles[network];

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
        ${style.bg}
        ${className}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
}

export { NetworkBadge };
