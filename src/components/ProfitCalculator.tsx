import React, { useState, useEffect } from 'react';
import { ProfitCalculatorInputs, ProfitCalculatorResults, defaultInputs } from '../types/ProfitCalculator';
import { calculateProfit } from '../utils/profitCalculator';
import { InputField } from './InputField';
import { ProfitResults } from './ProfitResults';
import './ProfitCalculator.css';

export const ProfitCalculator: React.FC = () => {
  const [inputs, setInputs] = useState<ProfitCalculatorInputs>(defaultInputs);
  const [results, setResults] = useState<ProfitCalculatorResults | null>(null);

  const updateInput = (field: keyof ProfitCalculatorInputs, value: string | number) => {
    setInputs(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCalculate = () => {
    const calculatedResults = calculateProfit(inputs);
    setResults(calculatedResults);
  };

  const handleReset = () => {
    setInputs(defaultInputs);
    setResults(null);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (inputs.sellingPrice > 0 && inputs.purchaseCost > 0 && inputs.exchangeRate > 0) {
      const calculatedResults = calculateProfit(inputs);
      setResults(calculatedResults);
    }
  }, [inputs]);

  return (
    <div className="profit-calculator">
      <div className="calculator-header">
        <h1>亚马逊利润计算器</h1>
        <p>输入产品信息和成本数据，实时计算净利润和利润率</p>
      </div>

      <div className="calculator-content">
        <div className="input-section">
          <h2>产品信息</h2>
          <div className="input-grid">
            <InputField
              label="ISIN"
              value={inputs.isin}
              onChange={(value) => updateInput('isin', value)}
              placeholder="输入产品ISIN码"
            />
            <InputField
              label="商品售价"
              value={inputs.sellingPrice}
              onChange={(value) => updateInput('sellingPrice', value)}
              type="number"
              suffix="USD"
              min={0}
              step={0.01}
              required
            />
          </div>

          <h2>成本信息</h2>
          <div className="input-grid">
            <InputField
              label="采购成本"
              value={inputs.purchaseCost}
              onChange={(value) => updateInput('purchaseCost', value)}
              type="number"
              suffix="CNY"
              min={0}
              step={0.01}
              required
            />
            <InputField
              label="单件头程运费"
              value={inputs.shippingCost}
              onChange={(value) => updateInput('shippingCost', value)}
              type="number"
              suffix="CNY"
              min={0}
              step={0.01}
            />
            <InputField
              label="当前汇率"
              value={inputs.exchangeRate}
              onChange={(value) => updateInput('exchangeRate', value)}
              type="number"
              suffix="USD/CNY"
              min={0}
              step={0.01}
              required
            />
          </div>

          <h2>费用信息</h2>
          <div className="input-grid">
            <InputField
              label="亚马逊销售佣金"
              value={inputs.amazonCommission}
              onChange={(value) => updateInput('amazonCommission', value)}
              type="number"
              suffix="%"
              min={0}
              max={100}
              step={0.1}
            />
            <InputField
              label="FBA配送费"
              value={inputs.fbaDeliveryFee}
              onChange={(value) => updateInput('fbaDeliveryFee', value)}
              type="number"
              suffix="USD"
              min={0}
              step={0.01}
            />
            <InputField
              label="月度仓储费"
              value={inputs.monthlyStorageFee}
              onChange={(value) => updateInput('monthlyStorageFee', value)}
              type="number"
              suffix="USD"
              min={0}
              step={0.01}
            />
            <InputField
              label="退货处理费"
              value={inputs.returnProcessingFee}
              onChange={(value) => updateInput('returnProcessingFee', value)}
              type="number"
              suffix="%"
              min={0}
              max={100}
              step={0.1}
            />
            <InputField
              label="广告费 (ACoS)"
              value={inputs.advertisingCost}
              onChange={(value) => updateInput('advertisingCost', value)}
              type="number"
              suffix="USD"
              min={0}
              step={0.01}
            />
            <InputField
              label="其他费用"
              value={inputs.otherFees}
              onChange={(value) => updateInput('otherFees', value)}
              type="number"
              suffix="USD"
              min={0}
              step={0.01}
            />
            <InputField
              label="其他成本 (VAT、关税等)"
              value={inputs.vatAndTariffs}
              onChange={(value) => updateInput('vatAndTariffs', value)}
              type="number"
              suffix="USD"
              min={0}
              step={0.01}
            />
          </div>

          <div className="button-group">
            <button className="btn btn-primary" onClick={handleCalculate}>
              计算利润
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              重置
            </button>
          </div>
        </div>

        <div className="results-section">
          {results && <ProfitResults results={results} />}
        </div>
      </div>
    </div>
  );
};
