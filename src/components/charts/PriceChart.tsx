"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { HistoricalPrice } from "@/types/stock";
import { formatCurrency } from "@/lib/format";

export default function PriceChart({ data }: { data: HistoricalPrice[] }) {
  if (data.length === 0) return <p className="text-gray-500">No price data available.</p>;

  const minPrice = Math.min(...data.map((d) => d.close)) * 0.95;
  const maxPrice = Math.max(...data.map((d) => d.close)) * 1.05;

  // Show ~12 evenly spaced labels
  const step = Math.max(1, Math.floor(data.length / 12));
  const tickIndices = new Set(
    Array.from({ length: 13 }, (_, i) => Math.min(i * step, data.length - 1))
  );

  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          tickFormatter={(val, index) =>
            tickIndices.has(index)
              ? new Date(val).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              : ""
          }
          interval={0}
        />
        <YAxis
          domain={[minPrice, maxPrice]}
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          tickFormatter={(v) => `$${v.toFixed(0)}`}
          width={60}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
          }}
          formatter={(value: number) => [formatCurrency(value), "Price"]}
          labelFormatter={(label) =>
            new Date(label).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          }
        />
        <Area
          type="monotone"
          dataKey="close"
          stroke="#3b82f6"
          strokeWidth={2}
          fill="url(#priceGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
