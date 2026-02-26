"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { PeerValuation } from "@/types/stock";

export default function PeerValuationChart({
  data,
}: {
  data: PeerValuation[];
}) {
  if (data.length === 0) return <p className="text-gray-500">No peer data available.</p>;

  const chartData = data.map((d) => ({
    ticker: d.ticker,
    "P/E Ratio": d.peRatio ?? 0,
    "P/S Ratio": d.psRatio ?? 0,
    "EV/EBITDA": d.evEbitda ?? 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart
        data={chartData}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="ticker" tick={{ fontSize: 12, fill: "#6b7280" }} />
        <YAxis
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          tickFormatter={(v) => `${v.toFixed(0)}x`}
          width={50}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
          }}
          formatter={(value: number) => `${value.toFixed(1)}x`}
        />
        <Legend />
        <Bar dataKey="P/E Ratio" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        <Bar dataKey="P/S Ratio" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
        <Bar dataKey="EV/EBITDA" fill="#f59e0b" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
