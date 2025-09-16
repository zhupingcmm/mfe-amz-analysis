export interface ProfitCalculatorInputs {
  isin: string;
  sellingPrice: number; // USD
  purchaseCost: number; // CNY
  shippingCost: number; // CNY per unit
  exchangeRate: number; // USD/CNY
  amazonCommission: number; // percentage (default 15%)
  fbaDeliveryFee: number; // USD
  monthlyStorageFee: number; // USD
  returnProcessingFee: number; // percentage (default 5%)
  advertisingCost: number; // USD (ACoS)
  otherFees: number; // USD
  vatAndTariffs: number; // USD
}

export interface ProfitCalculatorResults {
  totalRevenue: number; // USD
  totalCostCNY: number; // CNY
  totalCostUSD: number; // USD
  grossProfit: number; // USD
  netProfit: number; // USD
  profitMargin: number; // percentage
  breakdown: {
    purchaseCostUSD: number;
    shippingCostUSD: number;
    amazonCommissionAmount: number;
    returnProcessingAmount: number;
    totalFees: number;
  };
}

export const defaultInputs: ProfitCalculatorInputs = {
  isin: '',
  sellingPrice: 0,
  purchaseCost: 0,
  shippingCost: 0,
  exchangeRate: 7.2, // Default USD/CNY rate
  amazonCommission: 15,
  fbaDeliveryFee: 0,
  monthlyStorageFee: 0,
  returnProcessingFee: 5,
  advertisingCost: 0,
  otherFees: 0,
  vatAndTariffs: 0,
};
