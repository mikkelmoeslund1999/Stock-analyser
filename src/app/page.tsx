import SearchBar from "@/components/SearchBar";

const POPULAR_TICKERS = [
  { symbol: "AAPL", name: "Apple" },
  { symbol: "MSFT", name: "Microsoft" },
  { symbol: "GOOGL", name: "Alphabet" },
  { symbol: "AMZN", name: "Amazon" },
  { symbol: "NVDA", name: "NVIDIA" },
  { symbol: "META", name: "Meta" },
  { symbol: "TSLA", name: "Tesla" },
  { symbol: "JPM", name: "JP Morgan" },
];

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Hero */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Stock <span className="text-brand-600">Analyser</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-md mx-auto">
            Comprehensive equity research powered by real-time market data.
            Search any ticker to get started.
          </p>
        </div>

        {/* Search */}
        <SearchBar large />

        {/* Popular tickers */}
        <div className="space-y-3">
          <p className="text-sm text-gray-400">Popular tickers</p>
          <div className="flex flex-wrap justify-center gap-2">
            {POPULAR_TICKERS.map((t) => (
              <a
                key={t.symbol}
                href={`/stock/${t.symbol}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 transition-colors"
              >
                <span className="font-semibold">{t.symbol}</span>
                <span className="text-gray-400">{t.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
          <div className="p-4 glass-card">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <svg
                className="w-5 h-5 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Financial Analysis</h3>
            <p className="text-sm text-gray-500">
              Revenue, margins, cash flow, and profitability metrics
            </p>
          </div>
          <div className="p-4 glass-card">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <svg
                className="w-5 h-5 text-emerald-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Valuation</h3>
            <p className="text-sm text-gray-500">
              P/E, P/B, EV/EBITDA multiples with peer comparison
            </p>
          </div>
          <div className="p-4 glass-card">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <svg
                className="w-5 h-5 text-amber-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Risk Analysis</h3>
            <p className="text-sm text-gray-500">
              Beta, volatility, and key risk factors assessment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
