/**
 * @fileoverview A service for fetching stock prices.
 */

/**
 * Fetches the stock price for a given ticker symbol.
 * In a real application, this would call an external stock API.
 * For this example, it returns a random price.
 * @param ticker The stock ticker symbol (e.g., "GOOGL").
 * @returns A promise that resolves to the stock price.
 */
export async function getStockPrice(ticker: string): Promise<number> {
  console.log(`Fetching stock price for ${ticker}...`);
  // In a real app, you'd fetch this from an API.
  // We'll simulate it with a random number.
  const price = Math.random() * 1000 + 50;
  return parseFloat(price.toFixed(2));
}