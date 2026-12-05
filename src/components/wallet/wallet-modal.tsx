"use client";

import { useState } from "react";
import { useWallet } from "@/hooks/use-wallet";
import { Modal, ModalFooter } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { truncateAddress } from "@/lib/format";

interface WalletModalProps {
  open: boolean;
  onClose: () => void;
}

function WalletModal({ open, onClose }: WalletModalProps) {
  const { address, connected, network, disconnect, connect, connecting, error } =
    useWallet();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!address) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDisconnect = () => {
    disconnect();
    onClose();
  };

  if (!connected) {
    return (
      <Modal open={open} onClose={onClose} title="Connect Wallet" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Connect your Stellar wallet to access the ZK Credit Bureau.
          </p>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-sm text-red-700 dark:text-red-400">
              {error}
            </div>
          )}

          <button
            onClick={connect}
            disabled={connecting}
            className="w-full flex items-center gap-3 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
              <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 013 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 013 6v3" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                Freighter Wallet
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Stellar browser extension
              </p>
            </div>
          </button>

          <p className="text-xs text-zinc-400 dark:text-zinc-500 text-center">
            Don&apos;t have Freighter?{" "}
            <a
              href="https://www.freighter.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 hover:underline"
            >
              Install it here
            </a>
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={onClose} title="Wallet" size="sm">
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              Connected
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {network}
            </span>
          </div>
          <p className="font-mono text-sm text-zinc-700 dark:text-zinc-300 break-all">
            {address}
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
            >
              {copied ? "Copied!" : "Copy Address"}
            </button>
          </div>
        </div>

        <ModalFooter>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button variant="danger" size="sm" onClick={handleDisconnect}>
            Disconnect
          </Button>
        </ModalFooter>
      </div>
    </Modal>
  );
}

export { WalletModal, type WalletModalProps };
