"""Get a quote from a non-US exchange with the ScrapeBadger Google Finance Scraper API.

The same endpoint for SAP on Xetra, priced in euros.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/quote-international.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-finance/get-stockindex-quote
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/finance/quote",
    headers={"X-API-Key": API_KEY},
    params={
        "q": "SAP:ETR",
        "hl": "de",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
