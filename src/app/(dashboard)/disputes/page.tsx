"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { DisputeCard } from "@/components/disputes/dispute-card";
import { FileDisputeForm } from "@/components/disputes/file-dispute-form";
import { Modal } from "@/components/ui/modal";
import { useApi } from "@/hooks/use-api";
import * as disputeApi from "@/lib/api/disputes";
import type { Dispute } from "@/types";

type FilterKey = "all" | "pending" | "resolved";

export default function DisputesPage() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [showForm, setShowForm] = useState(false);
  const [page, setPage] = useState(1);

  const disputes = useApi<{ data: Dispute[]; total: number }>(
    () => disputeApi.listDisputes(page, 10, filter === "all" ? undefined : filter),
    [page, filter],
  );

  return (
    <>
      <PageHeader
        title="Disputes"
        description="Challenge or review credit attestation disputes"
      >
        <Button variant="primary" size="sm" onClick={() => setShowForm(true)}>
          File Dispute
        </Button>
      </PageHeader>

      <Tabs
        tabs={[
          { key: "all", label: "All" },
          { key: "pending", label: "Pending" },
          { key: "resolved", label: "Resolved" },
        ]}
        activeKey={filter}
        onChange={(key) => {
          setFilter(key as FilterKey);
          setPage(1);
        }}
        className="mb-6"
      />

      {disputes.loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : (disputes.data?.data ?? []).length === 0 ? (
        <div className="text-center py-16">
          <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
            <svg
              className="h-6 w-6 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            No disputes found
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {(disputes.data?.data ?? []).map((dispute) => (
            <DisputeCard key={dispute.id} dispute={dispute} />
          ))}
        </div>
      )}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="File a Dispute"
      >
        <FileDisputeForm
          onSuccess={() => {
            setShowForm(false);
            disputes.refetch?.();
          }}
        />
      </Modal>
    </>
  );
}
