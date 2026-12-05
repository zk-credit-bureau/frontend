"use client";

import { useState } from "react";
import { truncateAddress } from "@/lib/format";

interface AddressDisplayProps {
  address: string;
  truncate?: boolean;
  truncateChars?: number;
  copyable?: boolean;
  className?: string;
}

function AddressDisplay({
  address,
  truncate = true,
  truncateChars = 6,
  copyable = true,
  className = "",
}: AddressDisplayProps) {
  const [copied, setCopied] = useState(false);

  const displayAddress = truncate
    ? truncateAddress(address, truncateChars)
    : address;

  const handleCopy = async () => {
    if (!copyable) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-mono text-sm
        ${copyable ? "cursor-pointer hover:text-brand-600 dark:hover:text-brand-400 transition-colors" : ""}
        ${className}
      `}
      onClick={handleCopy}
      title={copyable ? "Click to copy" : address}
    >
      {displayAddress}
      {copyable && (
        <svg
          className={`w-3.5 h-3.5 flex-shrink-0 ${copied ? "text-emerald-500" : "text-zinc-400"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          {copied ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          )}
        </svg>
      )}
    </span>
  );
}

export { AddressDisplay, type AddressDisplayProps };
