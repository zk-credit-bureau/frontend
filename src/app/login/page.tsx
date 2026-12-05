"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWallet } from "@/hooks/use-wallet";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { signTransaction } from "@stellar/freighter-api";

export default function LoginPage() {
  const router = useRouter();
  const { address, connected, connect, connecting } = useWallet();
  const { login, loading: authLoading, error: authError } = useAuth();
  const [step, setStep] = useState<"connect" | "sign">("connect");

  const handleConnect = async () => {
    await connect();
    setStep("sign");
  };

  const handleLogin = async () => {
    if (!address) return;

    await login(address, async (challenge: string) => {
      const result = await signTransaction(challenge, {});
      return result.signedTxXdr;
    });

    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl gradient-brand flex items-center justify-center mb-6">
            <span className="text-white font-bold text-2xl">ZK</span>
          </div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            ZK Credit Bureau
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Prove your creditworthiness without revealing sensitive data
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                  ${connected ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400"}
                `}
              >
                {connected ? "✓" : "1"}
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Connect Wallet
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {connected
                    ? `Connected: ${address?.slice(0, 8)}...${address?.slice(-4)}`
                    : "Link your Stellar wallet via Freighter"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                2
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Sign Challenge
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Verify wallet ownership by signing a message
                </p>
              </div>
            </div>
          </div>

          {authError && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-sm text-red-700 dark:text-red-400">
              {authError}
            </div>
          )}

          {!connected ? (
            <Button
              fullWidth
              size="lg"
              onClick={handleConnect}
              loading={connecting}
            >
              Connect Freighter Wallet
            </Button>
          ) : (
            <Button
              fullWidth
              size="lg"
              onClick={handleLogin}
              loading={authLoading}
            >
              Sign &amp; Authenticate
            </Button>
          )}
        </div>

        <p className="text-center text-xs text-zinc-400 dark:text-zinc-500">
          Your financial data never leaves your device.
          <br />
          Only zero-knowledge proofs are shared on-chain.
        </p>
      </div>
    </div>
  );
}
