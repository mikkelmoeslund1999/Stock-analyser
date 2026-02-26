export interface StockQuote {
  symbol: string;
  shortName: string;
  longName: string;
  currency: string;
  regularMarketPrice: number;
  regularMarketChange: number;
  regularMarketChangePercent: number;
  regularMarketDayHigh: number;
  regularMarketDayLow: number;
  regularMarketVolume: number;
  regularMarketOpen: number;
  regularMarketPreviousClose: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  marketCap: number;
  trailingPE: number | null;
  forwardPE: number | null;
  priceToBook: number | null;
  priceToSalesTrailing12Months: number | null;
  dividendYield: number | null;
  beta: number | null;
  earningsPerShare: number | null;
  exchange: string;
  sector: string;
  industry: string;
}

export interface FinancialDataPoint {
  year: string;
  revenue: number;
  netIncome: number;
}

export interface MarginDataPoint {
  year: string;
  grossMargin: number;
  operatingMargin: number;
  netMargin: number;
}

export interface FCFDataPoint {
  year: string;
  fcf: number;
  capex: number;
}

export interface PeerValuation {
  ticker: string;
  peRatio: number | null;
  psRatio: number | null;
  evEbitda: number | null;
}

export interface SegmentData {
  segmentName: string;
  percentage: number;
}

export interface HistoricalPrice {
  date: string;
  close: number;
  volume: number;
}

export interface StockAnalysis {
  quote: StockQuote;
  historicalPrices: HistoricalPrice[];
  financials: FinancialDataPoint[];
  margins: MarginDataPoint[];
  cashFlow: FCFDataPoint[];
  peerValuations: PeerValuation[];
  segments: SegmentData[];
  summary: {
    description: string;
    website: string;
    fullTimeEmployees: number | null;
    ceo: string;
  };
}
