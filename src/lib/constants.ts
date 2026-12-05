export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export const SOROBAN_RPC_URL =
  process.env.NEXT_PUBLIC_SOROBAN_RPC_URL ?? "https://soroban-testnet.stellar.org";

export const CREDIT_VERIFIER_CONTRACT_ID =
  process.env.NEXT_PUBLIC_CONTRACT_ID ?? "";

export const STELLAR_NETWORK =
  process.env.NEXT_PUBLIC_STELLAR_NETWORK ?? "TESTNET";

export const STELLAR_NETWORK_PASSPHRASE =
  STELLAR_NETWORK === "MAINNET"
    ? "Public Global Stellar Network ; September 2015"
    : "Test SDF Network ; September 2015";

export const TIER_CONFIG = {
  prime: {
    label: "Prime",
    color: "#10b981",
    bgColor: "#ecfdf5",
    darkBgColor: "#064e3b",
    minScore: 740,
    maxLtvBoost: 2000,
  },
  "near-prime": {
    label: "Near Prime",
    color: "#3b82f6",
    bgColor: "#eff6ff",
    darkBgColor: "#1e3a5f",
    minScore: 670,
    maxLtvBoost: 1000,
  },
  subprime: {
    label: "Subprime",
    color: "#f59e0b",
    bgColor: "#fffbeb",
    darkBgColor: "#78350f",
    minScore: 580,
    maxLtvBoost: 500,
  },
  "deep-subprime": {
    label: "Deep Subprime",
    color: "#ef4444",
    bgColor: "#fef2f2",
    darkBgColor: "#7f1d1d",
    minScore: 300,
    maxLtvBoost: 0,
  },
  unscored: {
    label: "Unscored",
    color: "#6b7280",
    bgColor: "#f9fafb",
    darkBgColor: "#1f2937",
    minScore: 0,
    maxLtvBoost: 0,
  },
} as const;

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: "dashboard" },
  { label: "Credit Score", href: "/credit", icon: "credit" },
  { label: "Lending", href: "/lending", icon: "lending" },
  { label: "Disputes", href: "/disputes", icon: "disputes" },
  { label: "History", href: "/history", icon: "history" },
  { label: "Settings", href: "/settings", icon: "settings" },
] as const;

export const PROOF_STATUS = {
  pending: { label: "Pending", color: "text-zinc-500" },
  generating: { label: "Generating", color: "text-blue-500" },
  verified: { label: "Verified", color: "text-emerald-500" },
  failed: { label: "Failed", color: "text-red-500" },
  expired: { label: "Expired", color: "text-amber-500" },
} as const;
