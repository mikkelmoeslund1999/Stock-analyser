"use client";

import type { StockAnalysis } from "@/types/stock";
import { formatCurrency, formatLargeNumber, formatNumber } from "@/lib/format";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import StockHeader from "./StockHeader";
import PriceChart from "./charts/PriceChart";
import RevenueChart from "./charts/RevenueChart";
import MarginsChart from "./charts/MarginsChart";
import FCFChart from "./charts/FCFChart";
import PeerValuationChart from "./charts/PeerValuationChart";
import SegmentPieChart from "./charts/SegmentPieChart";

export default function StockReport({ data }: { data: StockAnalysis }) {
  const { quote, summary } = data;

  return (
    <div className="space-y-8">
      {/* Header */}
      <StockHeader quote={quote} />

      {/* Price Chart */}
      <Card title="Price History (1 Year)">
        <PriceChart data={data.historicalPrices} />
      </Card>

      {/* Section 1: Executive Summary */}
      <Card title="1. Executive Summary & Thesis">
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">{summary.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <h3 className="font-semibold text-emerald-800 mb-2">
                Key Strengths
              </h3>
              <ul className="space-y-1 text-sm text-emerald-700">
                <li>
                  • Market cap of {formatCurrency(quote.marketCap, true)}{" "}
                  indicates strong market position
                </li>
                {quote.trailingPE && quote.trailingPE < 25 && (
                  <li>• Reasonable valuation with P/E of {quote.trailingPE.toFixed(1)}</li>
                )}
                {quote.dividendYield && quote.dividendYield > 0 && (
                  <li>
                    • Dividend yield of {(quote.dividendYield * 100).toFixed(2)}%
                    provides income
                  </li>
                )}
                <li>• Established presence in {quote.sector || "its sector"}</li>
              </ul>
            </div>
            <div className="p-4 bg-red-50 rounded-xl border border-red-100">
              <h3 className="font-semibold text-red-800 mb-2">Key Risks</h3>
              <ul className="space-y-1 text-sm text-red-700">
                {quote.trailingPE && quote.trailingPE > 30 && (
                  <li>• Elevated P/E ratio of {quote.trailingPE.toFixed(1)} suggests premium valuation</li>
                )}
                {quote.beta && quote.beta > 1.2 && (
                  <li>• Beta of {quote.beta.toFixed(2)} indicates higher volatility</li>
                )}
                <li>• Macro-economic and sector-specific headwinds</li>
                <li>• Competitive pressure in {quote.industry || "the industry"}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-4">
            {summary.website && (
              <a
                href={summary.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brand-600 hover:underline"
              >
                Company Website
              </a>
            )}
            {summary.fullTimeEmployees && (
              <Badge variant="gray">
                {formatNumber(summary.fullTimeEmployees, 0)} employees
              </Badge>
            )}
            {summary.ceo !== "N/A" && (
              <Badge variant="blue">CEO: {summary.ceo}</Badge>
            )}
          </div>
        </div>
      </Card>

      {/* Section 2: Financial Performance */}
      <Card title="2. Financial Performance & Health">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">
              Revenue vs. Net Income
            </h3>
            <RevenueChart data={data.financials} />
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">
              Profit Margins Trend
            </h3>
            <MarginsChart data={data.margins} />
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">
              Free Cash Flow vs. CapEx
            </h3>
            <FCFChart data={data.cashFlow} />
          </div>
        </div>
      </Card>

      {/* Section 3: Valuation & Multiples */}
      <Card title="3. Valuation & Multiples">
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="stat-card text-center">
              <p className="text-sm text-gray-500">P/E (TTM)</p>
              <p className="text-xl font-bold">
                {quote.trailingPE ? `${quote.trailingPE.toFixed(1)}x` : "N/A"}
              </p>
            </div>
            <div className="stat-card text-center">
              <p className="text-sm text-gray-500">Forward P/E</p>
              <p className="text-xl font-bold">
                {quote.forwardPE ? `${quote.forwardPE.toFixed(1)}x` : "N/A"}
              </p>
            </div>
            <div className="stat-card text-center">
              <p className="text-sm text-gray-500">P/B Ratio</p>
              <p className="text-xl font-bold">
                {quote.priceToBook ? `${quote.priceToBook.toFixed(1)}x` : "N/A"}
              </p>
            </div>
            <div className="stat-card text-center">
              <p className="text-sm text-gray-500">EPS (TTM)</p>
              <p className="text-xl font-bold">
                {quote.earningsPerShare
                  ? formatCurrency(quote.earningsPerShare)
                  : "N/A"}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">
              Peer Valuation Comparison
            </h3>
            <PeerValuationChart data={data.peerValuations} />
          </div>
        </div>
      </Card>

      {/* Section 4: Business Model & Moat */}
      <Card title="4. Business Model & Competitive Moat">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">
              Revenue by Segment (Estimated)
            </h3>
            <SegmentPieChart data={data.segments} />
            <p className="text-xs text-gray-400 mt-2 text-center">
              Segment data is estimated based on sector classification
            </p>
          </div>

          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <h3 className="font-semibold text-blue-800 mb-2">
              Competitive Position
            </h3>
            <p className="text-sm text-blue-700">
              {quote.longName} operates in the {quote.industry || "N/A"} industry
              within the {quote.sector || "N/A"} sector. With a market
              capitalization of {formatCurrency(quote.marketCap, true)}, the
              company holds a{" "}
              {quote.marketCap > 200e9
                ? "mega-cap"
                : quote.marketCap > 10e9
                  ? "large-cap"
                  : quote.marketCap > 2e9
                    ? "mid-cap"
                    : "small-cap"}{" "}
              position in the market.
            </p>
          </div>
        </div>
      </Card>

      {/* Section 5: Growth */}
      <Card title="5. Growth Strategy & Future Outlook">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat-card">
              <p className="text-sm text-gray-500">Beta</p>
              <p className="text-xl font-bold">
                {quote.beta ? quote.beta.toFixed(2) : "N/A"}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {quote.beta
                  ? quote.beta > 1
                    ? "Higher volatility than market"
                    : "Lower volatility than market"
                  : ""}
              </p>
            </div>
            <div className="stat-card">
              <p className="text-sm text-gray-500">Day Range</p>
              <p className="text-xl font-bold">
                {formatCurrency(quote.regularMarketDayLow)} -{" "}
                {formatCurrency(quote.regularMarketDayHigh)}
              </p>
            </div>
            <div className="stat-card">
              <p className="text-sm text-gray-500">Volume</p>
              <p className="text-xl font-bold">
                {formatLargeNumber(quote.regularMarketVolume)}
              </p>
            </div>
          </div>

          {data.financials.length >= 2 && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">
                Revenue Growth Trajectory
              </h3>
              <p className="text-sm text-gray-600">
                {(() => {
                  const first = data.financials[0];
                  const last = data.financials[data.financials.length - 1];
                  if (first.revenue > 0 && last.revenue > 0) {
                    const growth =
                      ((last.revenue - first.revenue) / first.revenue) * 100;
                    return `Revenue grew from ${formatCurrency(first.revenue, true)} (${first.year}) to ${formatCurrency(last.revenue, true)} (${last.year}), representing a cumulative growth of ${growth.toFixed(1)}%.`;
                  }
                  return "Revenue data available for trend analysis.";
                })()}
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Section 6: Management & Risks */}
      <Card title="6. Management, Governance & Risks">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">Management</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-medium">CEO:</span>{" "}
                  {summary.ceo !== "N/A" ? summary.ceo : "Not available"}
                </p>
                {summary.fullTimeEmployees && (
                  <p>
                    <span className="font-medium">Employees:</span>{" "}
                    {formatNumber(summary.fullTimeEmployees, 0)}
                  </p>
                )}
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
              <h3 className="font-semibold text-amber-800 mb-2">
                Risk Assessment
              </h3>
              <ul className="space-y-1 text-sm text-amber-700">
                <li>• Market risk (systematic): Beta of {quote.beta?.toFixed(2) || "N/A"}</li>
                <li>• Sector-specific regulatory risks</li>
                <li>• Competition and technology disruption</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="p-4 bg-gray-100 rounded-xl text-xs text-gray-500 text-center">
        <p>
          This analysis is for informational purposes only and should not be
          considered financial advice. Data sourced from Yahoo Finance. Past
          performance does not guarantee future results. Always consult a
          qualified financial advisor before making investment decisions.
        </p>
      </div>
    </div>
  );
}
