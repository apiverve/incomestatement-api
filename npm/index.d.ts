declare module '@apiverve/incomestatement' {
  export interface incomestatementOptions {
    api_key: string;
    secure?: boolean;
  }

  /**
   * Describes fields the current plan does not unlock. Locked fields arrive as null
   * in `data`; `locked_fields` names them, using dot paths for nested fields.
   * Absent when the plan unlocks everything.
   */
  export interface PremiumInfo {
    message: string;
    upgrade_url: string;
    locked_fields: string[];
  }

  export interface incomestatementResponse {
    status: string;
    error: string | null;
    data: IncomeStatementData;
    code?: number;
    premium?: PremiumInfo;
  }


  interface IncomeStatementData {
      ticker:        null | string;
      company:       null | string;
      cik:           null | string;
      fiscalYear:    number | null;
      fiscalQuarter: number | null;
      filingType:    null | string;
      filingDate:    Date | null;
      periodEnd:     Date | null;
      periodType:    null | string;
      income:        Income;
      margins:       Margins;
      growth:        Growth;
      fourthQuarter: FourthQuarter;
      formatted:     Formatted;
  }
  
  interface Formatted {
      revenue:         null | string;
      grossProfit:     null | string;
      operatingIncome: null | string;
      netIncome:       null | string;
  }
  
  interface FourthQuarter {
      periodStart:     Date | null;
      periodEnd:       Date | null;
      revenue:         number | null;
      costOfRevenue:   number | null;
      grossProfit:     number | null;
      operatingIncome: number | null;
      netIncome:       number | null;
  }
  
  interface Growth {
      revenueYoY:   number | null;
      netIncomeYoY: number | null;
      epsYoY:       number | null;
  }
  
  interface Income {
      revenue:                number | null;
      costOfRevenue:          number | null;
      grossProfit:            number | null;
      grossProfitDerived:     boolean | null;
      operatingIncome:        number | null;
      netIncome:              number | null;
      eps:                    number | null;
      epsBasic:               number | null;
      sharesOutstanding:      number | null;
      sharesOutstandingBasic: number | null;
      researchAndDevelopment: number | null;
      sellingAndMarketing:    number | null;
      sellingGeneralAndAdmin: number | null;
      generalAndAdmin:        number | null;
      interestExpense:        null;
      incomeTax:              number | null;
      depreciation:           number | null;
      stockBasedCompensation: number | null;
  }
  
  interface Margins {
      grossMargin:      number | null;
      operatingMargin:  number | null;
      netMargin:        number | null;
      effectiveTaxRate: number | null;
  }

  export default class incomestatementWrapper {
    constructor(options: incomestatementOptions);

    execute(callback: (error: any, data: incomestatementResponse | null) => void): Promise<incomestatementResponse>;
    execute(query: Record<string, any>, callback: (error: any, data: incomestatementResponse | null) => void): Promise<incomestatementResponse>;
    execute(query?: Record<string, any>): Promise<incomestatementResponse>;
  }
}
