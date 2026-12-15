# Income Statement API - Ruby Gem

Income Statement returns the profit and loss statement for a US public company by ticker - revenue, cost of revenue, gross profit, operating income and net income - straight from SEC filings, with gross, operating and net margins and year-over-year growth calculated for you.

## Installation

Add this line to your application's Gemfile:

```ruby
gem 'apiverve_incomestatement'
```

And then execute:

```bash
$ bundle install
```

Or install it yourself as:

```bash
$ gem install apiverve_incomestatement
```

## Getting Started

Get your API key at [APIVerve](https://apiverve.com)

### Basic Usage

```ruby
require 'apiverve_incomestatement'

# Initialize the client
client = APIVerve::Incomestatement::Client.new(api_key: "YOUR_API_KEY")

# Make a request
response = client.execute({
  ticker: "AAPL",
  year: 0,
  quarter: 0
})

# Print the response
puts response
```


### Error Handling

```ruby
begin
  response = client.execute({ ticker: "AAPL", year: 0, quarter: 0 })
  puts response["data"]
rescue APIVerve::Incomestatement::ValidationError => e
  puts "Validation error: #{e.errors.join(', ')}"
rescue APIVerve::Incomestatement::APIError => e
  puts "API error: #{e.message}"
  puts "Status code: #{e.status_code}"
end
```

### Debug Mode

```ruby
# Enable debug logging
client = APIVerve::Incomestatement::Client.new(
  api_key: "YOUR_API_KEY",
  debug: true
)
```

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

## Documentation

For more information, visit the [API Documentation](https://docs.apiverve.com/ref/incomestatement?utm_source=rubygems&utm_medium=referral&utm_content=readme).

## Support

- Website: [https://apiverve.com/marketplace/incomestatement?utm_source=ruby&utm_medium=referral&utm_content=readme](https://apiverve.com/marketplace/incomestatement?utm_source=ruby&utm_medium=referral&utm_content=readme)
- Email: hello@apiverve.com

## License

This gem is available under the [MIT License](LICENSE).
