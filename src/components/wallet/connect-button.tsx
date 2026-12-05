"use client";

import { useWallet } from "@/hooks/use-wallet";
import { truncateAddress } from "@/lib/format";

interface ConnectButtonProps {
  onOpenModal?: () => void;
  className?: string;
}

function ConnectButton({ onOpenModal, className = "" }: ConnectButtonProps) {
  const { address, connected, connecting, connect } = useWallet();

  if (connected && address) {
    return (
      <button
        onClick={onOpenModal}
        className={`
          flex items-center gap-2 px-3 py-2 rounded-lg
          bg-zinc-100 dark:bg-zinc-800
          hover:bg-zinc-200 dark:hover:bg-zinc-700
          text-sm font-medium text-zinc-700 dark:text-zinc-300
          transition-colors
          ${className}
        `}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        {truncateAddress(address)}
      </button>
    );
  }

  return (
    <button
      onClick={connect}
      disabled={connecting}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg
        bg-brand-600 text-white
        hover:bg-brand-700 active:bg-brand-800
        disabled:opacity-50 disabled:cursor-not-allowed
        text-sm font-medium transition-colors
        ${className}
      `}
    >
      {connecting ? (
        <>
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Connecting...
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 013 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 013 6v3" />
          </svg>
          Connect Wallet
        </>
      )}
    </button>
  );
}

export { ConnectButton, type ConnectButtonProps };
