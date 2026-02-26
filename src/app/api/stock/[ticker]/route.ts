import { NextResponse } from "next/server";
import { getStockAnalysis } from "@/lib/yahoo-finance";

export async function GET(
  _request: Request,
  { params }: { params: { ticker: string } }
) {
  const ticker = params.ticker.toUpperCase();

  if (!/^[A-Z]{1,5}$/.test(ticker)) {
    return NextResponse.json(
      { error: "Invalid ticker symbol" },
      { status: 400 }
    );
  }

  try {
    const analysis = await getStockAnalysis(ticker);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error(`Failed to fetch data for ${ticker}:`, error);
    return NextResponse.json(
      { error: `Could not fetch data for ${ticker}. Please verify the ticker symbol.` },
      { status: 404 }
    );
  }
}
