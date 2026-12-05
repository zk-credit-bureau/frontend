"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Tabs } from "@/components/ui/tabs";
import { NotificationPrefs } from "@/components/settings/notification-prefs";
import { WalletSettings } from "@/components/settings/wallet-settings";
import { DataSourceSettings } from "@/components/settings/data-source-settings";

type SettingsTab = "notifications" | "wallet" | "data-sources";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("notifications");

  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your notifications, wallet, and data connections"
      />

      <Tabs
        tabs={[
          { key: "notifications", label: "Notifications" },
          { key: "wallet", label: "Wallet" },
          { key: "data-sources", label: "Data Sources" },
        ]}
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key as SettingsTab)}
        className="mb-6"
      />

      {activeTab === "notifications" && <NotificationPrefs />}
      {activeTab === "wallet" && <WalletSettings />}
      {activeTab === "data-sources" && <DataSourceSettings />}
    </>
  );
}
