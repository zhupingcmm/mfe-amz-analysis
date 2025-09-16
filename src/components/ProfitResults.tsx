import React from 'react';
import { ProfitCalculatorResults } from '../types/ProfitCalculator';
import { formatCurrency, formatPercentage } from '../utils/profitCalculator';

interface ProfitResultsProps {
  results: ProfitCalculatorResults;
}

export const ProfitResults: React.FC<ProfitResultsProps> = ({ results }) => {
  const {
    totalRevenue,
    totalCostCNY,
    totalCostUSD,
    grossProfit,
    netProfit,
    profitMargin,
    breakdown,
  } = results;

  const isProfit = netProfit > 0;

  return (
    <div className="profit-results">
      <h3>计算结果</h3>
      
      {/* 主要指标 */}
      <div className="main-metrics">
        <div className={`metric-card ${isProfit ? 'profit' : 'loss'}`}>
          <div className="metric-label">净利润</div>
          <div className="metric-value">{formatCurrency(netProfit)}</div>
        </div>
        <div className={`metric-card ${isProfit ? 'profit' : 'loss'}`}>
          <div className="metric-label">利润率</div>
          <div className="metric-value">{formatPercentage(profitMargin)}</div>
        </div>
      </div>

      {/* 详细分解 */}
      <div className="breakdown-section">
        <h4>成本分解</h4>
        <div className="breakdown-grid">
          <div className="breakdown-item">
            <span className="breakdown-label">总收入</span>
            <span className="breakdown-value">{formatCurrency(totalRevenue)}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">采购成本 (CNY)</span>
            <span className="breakdown-value">{formatCurrency(totalCostCNY, 'CNY')}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">采购成本 (USD)</span>
            <span className="breakdown-value">{formatCurrency(breakdown.purchaseCostUSD)}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">头程运费 (USD)</span>
            <span className="breakdown-value">{formatCurrency(breakdown.shippingCostUSD)}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">亚马逊佣金</span>
            <span className="breakdown-value">{formatCurrency(breakdown.amazonCommissionAmount)}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">退货处理费</span>
            <span className="breakdown-value">{formatCurrency(breakdown.returnProcessingAmount)}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">其他费用</span>
            <span className="breakdown-value">{formatCurrency(breakdown.totalFees)}</span>
          </div>
          <div className="breakdown-item total">
            <span className="breakdown-label">总成本</span>
            <span className="breakdown-value">{formatCurrency(totalCostUSD + breakdown.amazonCommissionAmount + breakdown.returnProcessingAmount + breakdown.totalFees)}</span>
          </div>
        </div>
      </div>

      {/* 毛利润 */}
      <div className="gross-profit">
        <div className="breakdown-item">
          <span className="breakdown-label">毛利润</span>
          <span className="breakdown-value">{formatCurrency(grossProfit)}</span>
        </div>
      </div>
    </div>
  );
};
