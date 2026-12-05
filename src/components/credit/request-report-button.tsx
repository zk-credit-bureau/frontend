"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import * as creditApi from "@/lib/api/credit";

function RequestReportButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleRequest() {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await creditApi.triggerIngestion();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate report",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {error && (
        <span className="text-sm text-red-500">{error}</span>
      )}
      {success && (
        <span className="text-sm text-emerald-500">
          Report generation started
        </span>
      )}
      <Button
        variant="primary"
        size="sm"
        onClick={handleRequest}
        disabled={loading}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin -ml-0.5 mr-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Generating...
          </>
        ) : (
          "New Report"
        )}
      </Button>
    </div>
  );
}

export { RequestReportButton };
