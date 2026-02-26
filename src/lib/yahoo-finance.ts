import yahooFinance from "yahoo-finance2";
import type {
  StockQuote,
  HistoricalPrice,
  FinancialDataPoint,
  MarginDataPoint,
  FCFDataPoint,
  PeerValuation,
  SegmentData,
  StockAnalysis,
} from "@/types/stock";

const PEER_MAP: Record<string, string[]> = {
  AAPL: ["MSFT", "GOOGL", "AMZN"],
  MSFT: ["AAPL", "GOOGL", "ORCL"],
  GOOGL: ["META", "MSFT", "AMZN"],
  AMZN: ["WMT", "SHOP", "BABA"],
  META: ["GOOGL", "SNAP", "PINS"],
  TSLA: ["F", "GM", "RIVN"],
  NVDA: ["AMD", "INTC", "AVGO"],
  JPM: ["BAC", "GS", "MS"],
  V: ["MA", "PYPL", "SQ"],
  JNJ: ["PFE", "UNH", "ABT"],
};

function getPeers(ticker: string): string[] {
  const upper = ticker.toUpperCase();
  if (PEER_MAP[upper]) return PEER_MAP[upper];
  return [];
}

async function getQuote(ticker: string): Promise<StockQuote> {
  const result = await yahooFinance.quote(ticker);
  const profile = await yahooFinance
    .quoteSummary(ticker, { modules: ["assetProfile", "defaultKeyStatistics"] })
    .catch(() => null);

  return {
    symbol: result.symbol,
    shortName: result.shortName || result.symbol,
    longName: result.longName || result.shortName || result.symbol,
    currency: result.currency || "USD",
    regularMarketPrice: result.regularMarketPrice || 0,
    regularMarketChange: result.regularMarketChange || 0,
    regularMarketChangePercent: result.regularMarketChangePercent || 0,
    regularMarketDayHigh: result.regularMarketDayHigh || 0,
    regularMarketDayLow: result.regularMarketDayLow || 0,
    regularMarketVolume: result.regularMarketVolume || 0,
    regularMarketOpen: result.regularMarketOpen || 0,
    regularMarketPreviousClose: result.regularMarketPreviousClose || 0,
    fiftyTwoWeekHigh: result.fiftyTwoWeekHigh || 0,
    fiftyTwoWeekLow: result.fiftyTwoWeekLow || 0,
    marketCap: result.marketCap || 0,
    trailingPE: result.trailingPE ?? null,
    forwardPE: result.forwardPE ?? null,
    priceToBook: result.priceToBook ?? null,
    priceToSalesTrailing12Months: null,
    dividendYield: null,
    beta:
      (profile?.defaultKeyStatistics?.beta as number | undefined) ?? null,
    earningsPerShare: result.epsTrailingTwelveMonths ?? null,
    exchange: result.exchange || "",
    sector: profile?.assetProfile?.sector || "",
    industry: profile?.assetProfile?.industry || "",
  };
}

async function getHistoricalPrices(
  ticker: string
): Promise<HistoricalPrice[]> {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setFullYear(startDate.getFullYear() - 1);

  const result = await yahooFinance.historical(ticker, {
    period1: startDate,
    period2: endDate,
    interval: "1d",
  });

  return result.map((q) => ({
    date: new Date(q.date).toISOString().split("T")[0],
    close: q.close || 0,
    volume: q.volume || 0,
  }));
}

async function getFinancials(ticker: string): Promise<{
  financials: FinancialDataPoint[];
  margins: MarginDataPoint[];
  cashFlow: FCFDataPoint[];
}> {
  const summary = await yahooFinance.quoteSummary(ticker, {
    modules: [
      "incomeStatementHistory",
      "cashflowStatementHistory",
    ],
  });

  const incomeStatements =
    summary.incomeStatementHistory?.incomeStatementHistory || [];
  const cashflowStatements =
    summary.cashflowStatementHistory?.cashflowStatements || [];

  const financials: FinancialDataPoint[] = incomeStatements
    .map((stmt) => ({
      year: new Date(stmt.endDate).getFullYear().toString(),
      revenue: stmt.totalRevenue || 0,
      netIncome: stmt.netIncome || 0,
    }))
    .reverse();

  const margins: MarginDataPoint[] = incomeStatements
    .map((stmt) => {
      const revenue = stmt.totalRevenue || 1;
      const grossProfit = stmt.grossProfit || 0;
      const operatingIncome = stmt.operatingIncome || 0;
      const netIncome = stmt.netIncome || 0;

      return {
        year: new Date(stmt.endDate).getFullYear().toString(),
        grossMargin: (grossProfit / revenue) * 100,
        operatingMargin: (operatingIncome / revenue) * 100,
        netMargin: (netIncome / revenue) * 100,
      };
    })
    .reverse();

  const cashFlow: FCFDataPoint[] = cashflowStatements
    .map((stmt) => ({
      year: new Date(stmt.endDate).getFullYear().toString(),
      fcf:
        (stmt.totalCashFromOperatingActivities || 0) -
        Math.abs(stmt.capitalExpenditures || 0),
      capex: Math.abs(stmt.capitalExpenditures || 0),
    }))
    .reverse();

  return { financials, margins, cashFlow };
}

async function getPeerValuations(
  ticker: string,
  peers: string[]
): Promise<PeerValuation[]> {
  const allTickers = [ticker, ...peers];
  const valuations: PeerValuation[] = [];

  for (const t of allTickers) {
    try {
      const q = await yahooFinance.quote(t);
      valuations.push({
        ticker: t.toUpperCase(),
        peRatio: q.trailingPE ?? null,
        psRatio: null,
        evEbitda: null,
      });
    } catch {
      valuations.push({
        ticker: t.toUpperCase(),
        peRatio: null,
        psRatio: null,
        evEbitda: null,
      });
    }
  }

  for (const v of valuations) {
    try {
      const summary = await yahooFinance.quoteSummary(v.ticker, {
        modules: ["defaultKeyStatistics"],
      });
      v.evEbitda =
        (summary.defaultKeyStatistics?.enterpriseToEbitda as number | undefined) ?? null;
    } catch {
      // Ignore failures for peer data
    }
  }

  return valuations;
}

function getSegments(sector: string): SegmentData[] {
  const sectorSegments: Record<string, SegmentData[]> = {
    Technology: [
      { segmentName: "Products", percentage: 45 },
      { segmentName: "Services", percentage: 35 },
      { segmentName: "Cloud/SaaS", percentage: 15 },
      { segmentName: "Other", percentage: 5 },
    ],
    "Financial Services": [
      { segmentName: "Consumer Banking", percentage: 35 },
      { segmentName: "Investment Banking", percentage: 30 },
      { segmentName: "Asset Management", percentage: 25 },
      { segmentName: "Other", percentage: 10 },
    ],
    Healthcare: [
      { segmentName: "Pharmaceuticals", percentage: 50 },
      { segmentName: "Medical Devices", percentage: 25 },
      { segmentName: "Consumer Health", percentage: 15 },
      { segmentName: "Other", percentage: 10 },
    ],
    "Consumer Cyclical": [
      { segmentName: "Retail", percentage: 40 },
      { segmentName: "E-Commerce", percentage: 35 },
      { segmentName: "Cloud Services", percentage: 20 },
      { segmentName: "Other", percentage: 5 },
    ],
    "Communication Services": [
      { segmentName: "Advertising", percentage: 50 },
      { segmentName: "Social Media", percentage: 30 },
      { segmentName: "Hardware/VR", percentage: 15 },
      { segmentName: "Other", percentage: 5 },
    ],
  };

  return (
    sectorSegments[sector] || [
      { segmentName: "Primary Business", percentage: 60 },
      { segmentName: "Secondary Business", percentage: 25 },
      { segmentName: "Other", percentage: 15 },
    ]
  );
}

export async function getStockAnalysis(
  ticker: string
): Promise<StockAnalysis> {
  const quote = await getQuote(ticker);
  const peers = getPeers(ticker.toUpperCase());

  const [historicalPrices, financialData, peerValuations] = await Promise.all([
    getHistoricalPrices(ticker),
    getFinancials(ticker),
    peers.length > 0
      ? getPeerValuations(ticker, peers)
      : Promise.resolve([
          {
            ticker: ticker.toUpperCase(),
            peRatio: quote.trailingPE,
            psRatio: quote.priceToSalesTrailing12Months,
            evEbitda: null as number | null,
          },
        ]),
  ]);

  const profile = await yahooFinance
    .quoteSummary(ticker, { modules: ["assetProfile"] })
    .catch(() => null);

  const officers = profile?.assetProfile?.companyOfficers || [];
  const ceo =
    officers.find(
      (o) =>
        o.title?.toLowerCase().includes("ceo") ||
        o.title?.toLowerCase().includes("chief executive")
    )?.name || "N/A";

  const segments = getSegments(quote.sector);

  return {
    quote,
    historicalPrices,
    financials: financialData.financials,
    margins: financialData.margins,
    cashFlow: financialData.cashFlow,
    peerValuations,
    segments,
    summary: {
      description:
        profile?.assetProfile?.longBusinessSummary || "No description available.",
      website: profile?.assetProfile?.website || "",
      fullTimeEmployees:
        profile?.assetProfile?.fullTimeEmployees ?? null,
      ceo,
    },
  };
}

export async function searchTickers(
  query: string
): Promise<Array<{ symbol: string; name: string; exchange: string }>> {
  const results = await yahooFinance.search(query);
  return (results.quotes || [])
    .filter(
      (q) =>
        "symbol" in q &&
        (q as Record<string, unknown>).quoteType === "EQUITY"
    )
    .slice(0, 8)
    .map((q) => ({
      symbol: (q as Record<string, unknown>).symbol as string,
      name:
        ((q as Record<string, unknown>).longname as string) ||
        ((q as Record<string, unknown>).shortname as string) ||
        ((q as Record<string, unknown>).symbol as string),
      exchange: ((q as Record<string, unknown>).exchange as string) || "",
    }));
}
