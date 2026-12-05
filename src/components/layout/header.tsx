"use client";

import type { ReactNode } from "react";

interface HeaderProps {
  onMenuClick: () => void;
  walletButton?: ReactNode;
  notificationButton?: ReactNode;
  isCollapsed: boolean;
}

function Header({ onMenuClick, walletButton, notificationButton, isCollapsed }: HeaderProps) {
  return (
    <header
      className={`
        fixed top-0 right-0 z-20 h-16
        bg-white/80 dark:bg-zinc-900/80
        backdrop-blur-md
        border-b border-zinc-200 dark:border-zinc-800
        transition-all duration-300
        ${isCollapsed ? "left-0 lg:left-[72px]" : "left-0 lg:left-[260px]"}
      `}
    >
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {notificationButton}
          {walletButton}
        </div>
      </div>
    </header>
  );
}

export { Header, type HeaderProps };
