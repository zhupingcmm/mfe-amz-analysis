import { ProfitCalculatorInputs, ProfitCalculatorResults } from '../types/ProfitCalculator';

export function calculateProfit(inputs: ProfitCalculatorInputs): ProfitCalculatorResults {
  const {
    sellingPrice,
    purchaseCost,
    shippingCost,
    exchangeRate,
    amazonCommission,
    fbaDeliveryFee,
    monthlyStorageFee,
    returnProcessingFee,
    advertisingCost,
    otherFees,
    vatAndTariffs,
  } = inputs;

  // Convert CNY costs to USD
  const purchaseCostUSD = purchaseCost / exchangeRate;
  const shippingCostUSD = shippingCost / exchangeRate;
  
  // Calculate total cost in CNY and USD
  const totalCostCNY = purchaseCost + shippingCost;
  const totalCostUSD = purchaseCostUSD + shippingCostUSD;

  // Calculate fees and commissions
  const amazonCommissionAmount = sellingPrice * (amazonCommission / 100);
  const returnProcessingAmount = sellingPrice * (returnProcessingFee / 100);
  const totalFees = fbaDeliveryFee + monthlyStorageFee + advertisingCost + otherFees + vatAndTariffs;

  // Calculate revenue and profits
  const totalRevenue = sellingPrice;
  const grossProfit = totalRevenue - amazonCommissionAmount - returnProcessingAmount;
  const netProfit = grossProfit - totalCostUSD - totalFees;
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  return {
    totalRevenue,
    totalCostCNY,
    totalCostUSD,
    grossProfit,
    netProfit,
    profitMargin,
    breakdown: {
      purchaseCostUSD,
      shippingCostUSD,
      amazonCommissionAmount,
      returnProcessingAmount,
      totalFees,
    },
  };
}

export function formatCurrency(amount: number, currency: 'USD' | 'CNY' = 'USD'): string {
  const symbol = currency === 'USD' ? '$' : '¥';
  return `${symbol}${amount.toFixed(2)}`;
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`;
}
