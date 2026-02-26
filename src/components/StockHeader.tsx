"use client";

import type { StockQuote } from "@/types/stock";
import { formatCurrency, formatPercent, formatLargeNumber } from "@/lib/format";
import Badge from "./ui/Badge";
import StatCard from "./ui/StatCard";

export default function StockHeader({ quote }: { quote: StockQuote }) {
  const isPositive = quote.regularMarketChange >= 0;

  return (
    <div className="space-y-6">
      {/* Title row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold text-gray-900">
              {quote.symbol}
            </h1>
            <Badge variant={isPositive ? "green" : "red"}>
              {formatPercent(quote.regularMarketChangePercent)}
            </Badge>
          </div>
          <p className="text-gray-500 text-lg">{quote.longName}</p>
          <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
            {quote.sector && <span>{quote.sector}</span>}
            {quote.sector && quote.industry && <span>·</span>}
            {quote.industry && <span>{quote.industry}</span>}
            {quote.exchange && <span>· {quote.exchange}</span>}
          </div>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bold text-gray-900">
            {formatCurrency(quote.regularMarketPrice)}
          </p>
          <p
            className={`text-lg font-medium ${isPositive ? "text-emerald-600" : "text-red-600"}`}
          >
            {isPositive ? "+" : ""}
            {formatCurrency(quote.regularMarketChange)} (
            {formatPercent(quote.regularMarketChangePercent)})
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard
          label="Market Cap"
          value={formatLargeNumber(quote.marketCap)}
        />
        <StatCard
          label="P/E (TTM)"
          value={quote.trailingPE ? quote.trailingPE.toFixed(1) : "N/A"}
        />
        <StatCard
          label="Forward P/E"
          value={quote.forwardPE ? quote.forwardPE.toFixed(1) : "N/A"}
        />
        <StatCard
          label="52W High"
          value={formatCurrency(quote.fiftyTwoWeekHigh)}
        />
        <StatCard
          label="52W Low"
          value={formatCurrency(quote.fiftyTwoWeekLow)}
        />
        <StatCard
          label="Div Yield"
          value={
            quote.dividendYield
              ? `${(quote.dividendYield * 100).toFixed(2)}%`
              : "N/A"
          }
        />
      </div>
    </div>
  );
}
