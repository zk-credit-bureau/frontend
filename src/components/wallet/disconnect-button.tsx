"use client";

import { useWallet } from "@/hooks/use-wallet";
import { Button } from "@/components/ui/button";

interface DisconnectButtonProps {
  onDisconnected?: () => void;
  className?: string;
}

function DisconnectButton({ onDisconnected, className = "" }: DisconnectButtonProps) {
  const { disconnect, connected } = useWallet();

  if (!connected) return null;

  const handleClick = () => {
    disconnect();
    onDisconnected?.();
  };

  return (
    <Button
      variant="danger"
      size="sm"
      onClick={handleClick}
      className={className}
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
        />
      </svg>
      Disconnect
    </Button>
  );
}

export { DisconnectButton, type DisconnectButtonProps };
