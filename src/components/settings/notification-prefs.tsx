"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface NotifPref {
  key: string;
  label: string;
  description: string;
  email: boolean;
  inApp: boolean;
}

const defaultPrefs: NotifPref[] = [
  {
    key: "attestation_expiry",
    label: "Attestation Expiry",
    description: "Reminders when your credit attestation is about to expire",
    email: true,
    inApp: true,
  },
  {
    key: "proof_complete",
    label: "Proof Generation",
    description: "Notification when ZK proof generation completes",
    email: false,
    inApp: true,
  },
  {
    key: "health_factor",
    label: "Health Factor Alerts",
    description: "Warnings when your health factor drops below safe levels",
    email: true,
    inApp: true,
  },
  {
    key: "dispute_update",
    label: "Dispute Updates",
    description: "Updates on disputes you've filed or that affect you",
    email: true,
    inApp: true,
  },
  {
    key: "pool_activity",
    label: "Pool Activity",
    description: "Updates on lending pool deposits, borrows, and rate changes",
    email: false,
    inApp: true,
  },
  {
    key: "score_change",
    label: "Credit Score Changes",
    description: "Notifications when your credit score or tier changes",
    email: true,
    inApp: true,
  },
];

function NotificationPrefs() {
  const [prefs, setPrefs] = useState(defaultPrefs);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function togglePref(key: string, channel: "email" | "inApp") {
    setPrefs((prev) =>
      prev.map((p) =>
        p.key === key ? { ...p, [channel]: !p[channel] } : p,
      ),
    );
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));
    setSaving(false);
    setSaved(true);
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Notification Preferences
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Choose how you want to be notified about events
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving..." : saved ? "Saved" : "Save Changes"}
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-100 dark:border-zinc-800">
              <th className="text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pb-3">
                Event
              </th>
              <th className="text-center text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pb-3 w-24">
                Email
              </th>
              <th className="text-center text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pb-3 w-24">
                In-App
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {prefs.map((pref) => (
              <tr key={pref.key}>
                <td className="py-4">
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {pref.label}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {pref.description}
                  </div>
                </td>
                <td className="text-center">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pref.email}
                      onChange={() => togglePref(pref.key, "email")}
                      className="sr-only peer"
                    />
                    <div className="relative w-9 h-5 bg-zinc-200 dark:bg-zinc-700 rounded-full peer peer-checked:bg-indigo-500 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                  </label>
                </td>
                <td className="text-center">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pref.inApp}
                      onChange={() => togglePref(pref.key, "inApp")}
                      className="sr-only peer"
                    />
                    <div className="relative w-9 h-5 bg-zinc-200 dark:bg-zinc-700 rounded-full peer peer-checked:bg-indigo-500 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export { NotificationPrefs };
