"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import * as disputeApi from "@/lib/api/disputes";

interface FileDisputeFormProps {
  onSuccess: () => void;
}

const disputeReasons = [
  { value: "incorrect_tier", label: "Incorrect Credit Tier Assignment" },
  { value: "stale_data", label: "Stale or Outdated Data Used" },
  { value: "fraudulent_proof", label: "Suspected Fraudulent Proof" },
  { value: "data_error", label: "Data Source Error" },
  { value: "other", label: "Other" },
];

function FileDisputeForm({ onSuccess }: FileDisputeFormProps) {
  const [subjectAddress, setSubjectAddress] = useState("");
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const [evidenceHash, setEvidenceHash] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!subjectAddress.trim()) {
      setError("Subject address is required");
      return;
    }
    if (!reason) {
      setError("Please select a reason");
      return;
    }
    if (!description.trim()) {
      setError("Description is required");
      return;
    }

    setLoading(true);
    try {
      await disputeApi.fileDispute({
        subjectAddress: subjectAddress.trim(),
        reason,
        description: description.trim(),
        evidenceHash: evidenceHash.trim() || undefined,
      });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to file dispute");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 block">
          Subject Address
        </label>
        <Input
          value={subjectAddress}
          onChange={(e) => setSubjectAddress(e.target.value)}
          placeholder="G... (Stellar address of the attestation subject)"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 block">
          Reason
        </label>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Select a reason...</option>
          {disputeReasons.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 block">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          placeholder="Describe the issue in detail..."
        />
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 block">
          Evidence Hash{" "}
          <span className="text-zinc-400 font-normal">(optional)</span>
        </label>
        <Input
          value={evidenceHash}
          onChange={(e) => setEvidenceHash(e.target.value)}
          placeholder="SHA-256 hash of supporting evidence"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button
        type="submit"
        variant="primary"
        className="w-full"
        disabled={loading}
      >
        {loading ? "Filing..." : "Submit Dispute"}
      </Button>
    </form>
  );
}

export { FileDisputeForm };
