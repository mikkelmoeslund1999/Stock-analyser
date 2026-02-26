"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import type { StockAnalysis } from "@/types/stock";
import StockReport from "@/components/StockReport";
import SearchBar from "@/components/SearchBar";
import Spinner from "@/components/ui/Spinner";

export default function StockPage() {
  const params = useParams();
  const ticker = (params.ticker as string).toUpperCase();
  const [data, setData] = useState<StockAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setData(null);

    fetch(`/api/stock/${ticker}`)
      .then(async (res) => {
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || `Failed to fetch data for ${ticker}`);
        }
        return res.json();
      })
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [ticker]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search bar at top */}
      <div className="mb-8 max-w-xl">
        <SearchBar />
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <Spinner size="lg" />
          <p className="text-gray-500 text-lg">
            Analysing <span className="font-semibold">{ticker}</span>...
          </p>
          <p className="text-gray-400 text-sm">
            Fetching financial data and computing metrics
          </p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
          </div>
          <p className="text-red-600 text-lg font-medium">{error}</p>
          <a
            href="/"
            className="text-brand-600 hover:underline text-sm"
          >
            Back to search
          </a>
        </div>
      )}

      {/* Report */}
      {data && <StockReport data={data} />}
    </div>
  );
}
