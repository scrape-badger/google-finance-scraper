// Get a stock quote with the ScrapeBadger Google Finance Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/quote.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-finance/get-stockindex-quote

const params = new URLSearchParams({
  q: 'AAPL:NASDAQ',
});

const response = await fetch(`https://scrapebadger.com/v1/google/finance/quote?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
