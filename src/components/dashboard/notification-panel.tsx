"use client";

import { useState } from "react";
import type { Notification } from "@/types";
import { formatRelativeTime } from "@/lib/format";
import { Dropdown } from "@/components/ui/dropdown";

interface NotificationPanelProps {
  notifications: Notification[];
  unreadCount: number;
  onMarkRead?: (id: string) => void;
  onMarkAllRead?: () => void;
  className?: string;
}

const typeIcons: Record<Notification["type"], string> = {
  proof_expiry: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  tier_change: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  health_warning: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  dispute_update: "M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  system: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
};

function NotificationBell({
  notifications,
  unreadCount,
  onMarkRead,
  onMarkAllRead,
  className = "",
}: NotificationPanelProps) {
  return (
    <Dropdown
      align="right"
      className={className}
      trigger={
        <button className="relative p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      }
    >
      <div className="w-80 max-h-96 overflow-y-auto">
        <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-100 dark:border-zinc-800">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Notifications
          </span>
          {unreadCount > 0 && onMarkAllRead && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMarkAllRead();
              }}
              className="text-xs text-brand-600 dark:text-brand-400 hover:underline"
            >
              Mark all read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="px-4 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
            No notifications
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => !n.read && onMarkRead?.(n.id)}
              className={`
                flex items-start gap-3 px-4 py-3 cursor-pointer
                hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors
                ${!n.read ? "bg-brand-50/50 dark:bg-brand-900/10" : ""}
              `}
            >
              <div className="mt-0.5 p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={typeIcons[n.type]} />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-tight">
                  {n.title}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-2">
                  {n.message}
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
                  {formatRelativeTime(n.createdAt)}
                </p>
              </div>
              {!n.read && (
                <span className="w-2 h-2 rounded-full bg-brand-500 mt-2 flex-shrink-0" />
              )}
            </div>
          ))
        )}
      </div>
    </Dropdown>
  );
}

export { NotificationBell, type NotificationPanelProps };
