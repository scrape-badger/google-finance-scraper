#!/usr/bin/env bash
# Get a currency exchange rate with the ScrapeBadger Google Finance Scraper API.
# The same endpoint for the euro to US dollar rate.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/quote-currency.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-finance/get-stockindex-quote

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/finance/quote" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=EUR-USD'
