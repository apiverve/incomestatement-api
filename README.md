# [Income Statement API](https://apiverve.com/marketplace/incomestatement?utm_source&#x3D;github&amp;utm_medium&#x3D;referral&amp;utm_content&#x3D;readme)

Income Statement returns the profit and loss statement for a US public company by ticker - revenue, cost of revenue, gross profit, operating income and net income - straight from SEC filings, with gross, operating and net margins and year-over-year growth calculated for you.

The Income Statement API provides a simple, reliable way to integrate income statement functionality into your applications. Built for developers who need production-ready income statement capabilities without the complexity of building from scratch.

**[View API Details →](https://apiverve.com/marketplace/incomestatement?utm_source&#x3D;github&amp;utm_medium&#x3D;referral&amp;utm_content&#x3D;readme)**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![API Status](https://img.shields.io/badge/Status-Active-green.svg)](https://apiverve.com/marketplace/incomestatement?utm_source&#x3D;github&amp;utm_medium&#x3D;referral&amp;utm_content&#x3D;readme)
[![Method](https://img.shields.io/badge/Method-GET-blue.svg)](#)
[![Platform](https://img.shields.io/badge/Platform-Multi--Platform-orange.svg)](#installation)

**Available on:**
[![npm](https://img.shields.io/badge/npm-CB3837?style=flat&logo=npm&logoColor=white)](https://www.npmjs.com/package/@apiverve/incomestatement)
[![NuGet](https://img.shields.io/badge/NuGet-004880?style=flat&logo=nuget&logoColor=white)](https://www.nuget.org/packages/APIVerve.API.IncomeStatement)
[![PyPI](https://img.shields.io/badge/PyPI-3776AB?style=flat&logo=python&logoColor=white)](https://pypi.org/project/apiverve-incomestatement/)
[![RubyGems](https://img.shields.io/badge/RubyGems-E9573F?style=flat&logo=rubygems&logoColor=white)](https://rubygems.org/gems/apiverve_incomestatement)
[![Packagist](https://img.shields.io/badge/Packagist-F28D1A?style=flat&logo=packagist&logoColor=white)](https://packagist.org/packages/apiverve/incomestatement)
[![Go](https://img.shields.io/badge/Go-00ADD8?style=flat&logo=go&logoColor=white)](#-go)
[![Dart](https://img.shields.io/badge/Dart-0175C2?style=flat&logo=dart&logoColor=white)](https://pub.dev/packages/apiverve_incomestatement)
[![JitPack](https://img.shields.io/badge/JitPack-2E7D32?style=flat&logo=android&logoColor=white)](#-android-jitpack)

---

## Quick Start

### Using JavaScript

```javascript
async function callIncomeStatementAPI() {
    try {
        const params = new URLSearchParams({
            ticker: 'AAPL'
        });

        const response = await fetch(`https://api.apiverve.com/v1/incomestatement?${params}`, {
            method: 'GET',
            headers: {
                'x-api-key': 'YOUR_API_KEY_HERE'
            }
        });

        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error:', error);
    }
}

callIncomeStatementAPI();
```

### Using cURL

```bash
curl -X GET "https://api.apiverve.com/v1/incomestatement?ticker=AAPL" \
  -H "x-api-key: YOUR_API_KEY_HERE"
```

**Get your API key:** [https://apiverve.com](https://apiverve.com)

**📁 For more examples, see the [examples folder](./examples/)**

---

## Installation

Choose your preferred programming language:

### 📦 NPM (JavaScript/Node.js)

```bash
npm install @apiverve/incomestatement
```

[**View NPM Package →**](https://www.npmjs.com/package/@apiverve/incomestatement) | [**Package Code →**](./npm/)

---

### 🔷 NuGet (.NET/C#)

```bash
dotnet add package APIVerve.API.IncomeStatement
```

[**View NuGet Package →**](https://www.nuget.org/packages/APIVerve.API.IncomeStatement) | [**Package Code →**](./nuget/)

---

### 🐍 Python (PyPI)

```bash
pip install apiverve-incomestatement
```

[**View PyPI Package →**](https://pypi.org/project/apiverve-incomestatement/) | [**Package Code →**](./python/)

---

### 💎 Ruby (RubyGems)

```bash
gem install apiverve_incomestatement
```

[**View RubyGems Package →**](https://rubygems.org/gems/apiverve_incomestatement) | [**Package Code →**](./ruby/)

---

### 🐘 PHP (Packagist)

```bash
composer require apiverve/incomestatement
```

[**View Packagist Package →**](https://packagist.org/packages/apiverve/incomestatement) | [**Package Code →**](./php/)

---

### 🎯 Dart (pub.dev)

```bash
dart pub add apiverve_incomestatement
```

[**View pub.dev Package →**](https://pub.dev/packages/apiverve_incomestatement) | [**Package Code →**](./dart/)

---

### 🤖 Android (JitPack)

```gradle
implementation 'com.github.apiverve:incomestatement-api:1.0.0'
```

[**Package Code →**](./android/)

---

### 🐹 Go

```bash
go get github.com/apiverve/incomestatement-api/go
```

[**Package Code →**](./go/)

---

## Why Use This API?

| Feature | Benefit |
|---------|---------|
| **Multi-language SDKs** | Native packages for JavaScript, Python, C#, Go, and Android |
| **Simple Integration** | Single API key authentication, consistent response format |
| **Production Ready** | 99.9% uptime SLA, served from 24 global regions |
| **Comprehensive Docs** | Full examples, OpenAPI spec, and dedicated support |

---

## Documentation

- 🏠 **API Home:** [Income Statement API](https://apiverve.com/marketplace/incomestatement?utm_source&#x3D;github&amp;utm_medium&#x3D;referral&amp;utm_content&#x3D;readme)
- 📚 **API Reference:** [docs.apiverve.com/ref/incomestatement](https://docs.apiverve.com/ref/incomestatement)
- 📖 **OpenAPI Spec:** [openapi.yaml](./openapi.yaml)
- 💡 **Examples:** [examples/](./examples/)

---

## What Can You Build?

The Income Statement API is commonly used for:

- **Web Applications** - Add income statement features to your frontend or backend
- **Mobile Apps** - Native SDKs for Android development
- **Automation** - Integrate with n8n, Zapier, or custom workflows
- **SaaS Products** - Enhance your product with income statement capabilities
- **Data Pipelines** - Process and analyze data at scale

---

## API Reference

### Authentication
All requests require an API key in the header:
```
x-api-key: YOUR_API_KEY_HERE
```

Get your API key: [https://apiverve.com](https://apiverve.com)

### Response Format

Every APIVerve endpoint returns the same envelope — check `status`, then read `data`:

```json
{
  "status": "ok",
  "error": null,
  "data": { ... }
}
```

### Example Response

A real response from the Income Statement API:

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

## Support & Community

- 🏠 **API Home**: [Income Statement API](https://apiverve.com/marketplace/incomestatement?utm_source&#x3D;github&amp;utm_medium&#x3D;referral&amp;utm_content&#x3D;readme)
- 💬 **Support**: [https://apiverve.com/contact](https://apiverve.com/contact)
- 🐛 **Issues**: [GitHub Issues](../../issues)
- 📖 **Documentation**: [https://docs.apiverve.com](https://docs.apiverve.com)
- 🌐 **Website**: [https://apiverve.com](https://apiverve.com)

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Security

For security concerns, please review our [Security Policy](SECURITY.md).

---

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

Built with ❤️ by [APIVerve](https://apiverve.com)

Copyright © 2026 APIVerve. All rights reserved.
