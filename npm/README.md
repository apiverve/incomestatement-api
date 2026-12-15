# Income Statement API

Income Statement returns the profit and loss statement for a US public company by ticker - revenue, cost of revenue, gross profit, operating income and net income - straight from SEC filings, with gross, operating and net margins and year-over-year growth calculated for you.

[![npm version](https://img.shields.io/npm/v/@apiverve/incomestatement.svg)](https://www.npmjs.com/package/@apiverve/incomestatement)

This is a JavaScript wrapper for the [Income Statement API](https://apiverve.com/marketplace/incomestatement?utm_source=npm&utm_medium=referral&utm_content=readme)

---

## Installation

Using npm:
```shell
npm install @apiverve/incomestatement
```

Using yarn:
```shell
yarn add @apiverve/incomestatement
```

---

## Configuration

Before using the Income Statement API client, you have to setup your account and obtain your API Key.
You can get it by signing up at [https://apiverve.com](https://apiverve.com?utm_source=npm&utm_medium=referral&utm_content=readme)

---

## Quick Start

[Get started with the Quick Start Guide](https://docs.apiverve.com/quickstart?utm_source=npm&utm_medium=referral&utm_content=readme)

The Income Statement API documentation is found here: [https://docs.apiverve.com/ref/incomestatement](https://docs.apiverve.com/ref/incomestatement?utm_source=npm&utm_medium=referral&utm_content=readme).
You can find parameters, example responses, and status codes documented here.

### Setup

```javascript
const incomestatementAPI = require('@apiverve/incomestatement');
const api = new incomestatementAPI({
    api_key: '[YOUR_API_KEY]'
});
```

---

## Usage

---

### Perform Request

Using the API is simple. All you have to do is make a request. The API will return a response with the data you requested.

```javascript
var query = {
  ticker: "AAPL",
  year: 0,
  quarter: 0
};

api.execute(query, function (error, data) {
    if (error) {
        return console.error(error);
    } else {
        console.log(data);
    }
});
```

---

### Using Promises

You can also use promises to make requests. The API returns a promise that you can use to handle the response.

```javascript
var query = {
  ticker: "AAPL",
  year: 0,
  quarter: 0
};

api.execute(query)
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error(error);
    });
```

---

### Using Async/Await

You can also use async/await to make requests. The API returns a promise that you can use to handle the response.

```javascript
async function makeRequest() {
    var query = {
  ticker: "AAPL",
  year: 0,
  quarter: 0
};

    try {
        const data = await api.execute(query);
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
```

---

## Example Response

```json
{
  "status": "ok",
  "error": null,
  "data": {
    "ticker": "AAPL",
    "company": "Apple Inc.",
    "cik": "0000320193",
    "fiscalYear": 2026,
    "fiscalQuarter": 4,
    "filingType": "10-K",
    "filingDate": "2026-11-03",
    "periodEnd": "2026-09-26",
    "periodType": "annual",
    "income": {
      "revenue": 478834000000,
      "costOfRevenue": 245232000000,
      "grossProfit": 233602000000,
      "grossProfitDerived": false,
      "operatingIncome": 158063000000,
      "netIncome": 132175000000,
      "eps": 8.98,
      "epsBasic": 9.01,
      "sharesOutstanding": 14720306000,
      "sharesOutstandingBasic": 14661935000,
      "researchAndDevelopment": 45765000000,
      "sellingAndMarketing": 21134000000,
      "sellingGeneralAndAdmin": 29774000000,
      "generalAndAdmin": 8640000000,
      "interestExpense": null,
      "incomeTax": 27062000000,
      "depreciation": 13423000000,
      "stockBasedCompensation": 13789000000
    },
    "margins": {
      "grossMargin": 48.79,
      "operatingMargin": 33.01,
      "netMargin": 27.6,
      "effectiveTaxRate": 17.12
    },
    "growth": {
      "revenueYoY": 15.06,
      "netIncomeYoY": 18,
      "epsYoY": 20.38
    },
    "fourthQuarter": {
      "periodStart": "2026-06-28",
      "periodEnd": "2026-09-26",
      "revenue": 114477000000,
      "costOfRevenue": 59657000000,
      "grossProfit": 54820000000,
      "operatingIncome": 35631000000,
      "netIncome": 30711000000
    },
    "formatted": {
      "revenue": "$478.83B",
      "grossProfit": "$233.60B",
      "operatingIncome": "$158.06B",
      "netIncome": "$132.18B"
    }
  }
}
```

---

## Customer Support

Need any assistance? [Get in touch with Customer Support](https://apiverve.com/contact?utm_source=npm&utm_medium=referral&utm_content=readme).

---

## Updates

Stay up to date by following [@apiverveHQ](https://twitter.com/apiverveHQ) on Twitter.

---

## Legal

All usage of the APIVerve website, API, and services is subject to the [APIVerve Terms of Service](https://apiverve.com/terms?utm_source=npm&utm_medium=referral&utm_content=readme) and [Privacy Policy](https://apiverve.com/privacy?utm_source=npm&utm_medium=referral&utm_content=readme).

---

## License
Licensed under the MIT License (MIT)

Copyright (&copy;) 2026 APIVerve, and EvlarSoft LLC

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
