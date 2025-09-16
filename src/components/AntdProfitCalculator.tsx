import React, { useState, useEffect } from 'react';
import {
  Card,
  Form,
  Input,
  InputNumber,
  Button,
  Row,
  Col,
  Typography,
  Statistic,
  Divider,
  Space,
  Alert,
  Tooltip,
} from 'antd';
import {
  CalculatorOutlined,
  DollarOutlined,
  TrophyOutlined,
  InfoCircleOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { ProfitCalculatorInputs, ProfitCalculatorResults, defaultInputs } from '../types/ProfitCalculator';
import { calculateProfit, formatCurrency } from '../utils/profitCalculator';
import './AntdProfitCalculator.css';

const { Title, Text } = Typography;

export const AntdProfitCalculator: React.FC = () => {
  const [form] = Form.useForm();
  const [inputs, setInputs] = useState<ProfitCalculatorInputs>(defaultInputs);
  const [results, setResults] = useState<ProfitCalculatorResults | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFormChange = (_: any, allValues: any) => {
    const newInputs = { ...inputs, ...allValues };
    setInputs(newInputs);
  };

  const handleCalculate = async () => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500)); // 模拟计算延迟
      const calculatedResults = calculateProfit(inputs);
      setResults(calculatedResults);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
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

  const isProfit = results && results.netProfit > 0;

  return (
    <div className="profit-calculator-container">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <Title level={1} style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 16
        }}>
          <CalculatorOutlined /> 亚马逊利润计算器
        </Title>
        <Text type="secondary" style={{ fontSize: 16 }}>
          输入产品信息和成本数据，实时计算净利润和利润率
        </Text>
      </div>

      <Row gutter={[32, 32]}>
        {/* 输入表单区域 */}
        <Col xs={24} lg={14}>
          <Card 
            title={
              <Space>
                <DollarOutlined />
                产品信息录入
              </Space>
            }
            style={{ 
              borderRadius: 16,
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
            }}
          >
            <Form
              form={form}
              layout="vertical"
              initialValues={defaultInputs}
              onValuesChange={handleFormChange}
              size="large"
            >
              {/* 产品信息 */}
              <Title level={4} className="section-title">
                📦 产品信息
              </Title>
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="ISIN"
                    name="isin"
                    tooltip="产品的国际标准识别号码"
                  >
                    <Input 
                      placeholder="输入产品ISIN码" 
                      prefix={<InfoCircleOutlined />}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label={
                      <Space>
                        商品售价
                        <Tooltip title="产品在亚马逊的售价">
                          <InfoCircleOutlined style={{ color: '#1890ff' }} />
                        </Tooltip>
                      </Space>
                    }
                    name="sellingPrice"
                    rules={[{ required: true, message: '请输入商品售价' }]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="$"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

              {/* 成本信息 */}
              <Title level={4} className="section-title">
                💰 成本信息
              </Title>
              <Row gutter={16}>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="采购成本"
                    name="purchaseCost"
                    rules={[{ required: true, message: '请输入采购成本' }]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="¥"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="单件头程运费"
                    name="shippingCost"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="¥"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="当前汇率"
                    name="exchangeRate"
                    rules={[{ required: true, message: '请输入汇率' }]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="7.20"
                      suffix="USD/CNY"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

              {/* 费用信息 */}
              <Title level={4} className="section-title">
                📊 费用信息
              </Title>
              <Row gutter={16}>
                <Col xs={24} sm={12} md={8}>
                  <Form.Item
                    label="亚马逊销售佣金"
                    name="amazonCommission"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="15"
                      suffix="%"
                      min={0}
                      max={100}
                      step={0.1}
                      precision={1}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <Form.Item
                    label="FBA配送费"
                    name="fbaDeliveryFee"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="$"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <Form.Item
                    label="月度仓储费"
                    name="monthlyStorageFee"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="$"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <Form.Item
                    label="退货处理费"
                    name="returnProcessingFee"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="5"
                      suffix="%"
                      min={0}
                      max={100}
                      step={0.1}
                      precision={1}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <Form.Item
                    label="广告费 (ACoS)"
                    name="advertisingCost"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="$"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <Form.Item
                    label="其他费用"
                    name="otherFees"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="$"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24}>
                  <Form.Item
                    label="其他成本 (VAT、关税等)"
                    name="vatAndTariffs"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.00"
                      prefix="$"
                      min={0}
                      step={0.01}
                      precision={2}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

              <Space style={{ width: '100%', justifyContent: 'center' }}>
                <Button
                  type="primary"
                  size="large"
                  icon={<CalculatorOutlined />}
                  onClick={handleCalculate}
                  loading={loading}
                  style={{ minWidth: 120 }}
                >
                  计算利润
                </Button>
                <Button
                  size="large"
                  icon={<ReloadOutlined />}
                  onClick={handleReset}
                  style={{ minWidth: 120 }}
                >
                  重置
                </Button>
              </Space>
            </Form>
          </Card>
        </Col>

        {/* 计算结果区域 */}
        <Col xs={24} lg={10}>
          {results && (
            <div style={{ position: 'sticky', top: 20 }}>
              {/* 主要指标 */}
              <Card
                title={
                  <Space>
                    <TrophyOutlined />
                    计算结果
                  </Space>
                }
                style={{ 
                  marginBottom: 24,
                  borderRadius: 16,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
                }}
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <Card size="small" style={{ textAlign: 'center', background: isProfit ? '#f6ffed' : '#fff2f0' }}>
                      <Statistic
                        title="净利润"
                        value={results.netProfit}
                        precision={2}
                        prefix="$"
                        valueStyle={{ 
                          color: isProfit ? '#52c41a' : '#ff4d4f',
                          fontWeight: 'bold'
                        }}
                      />
                    </Card>
                  </Col>
                  <Col span={12}>
                    <Card size="small" style={{ textAlign: 'center', background: isProfit ? '#f6ffed' : '#fff2f0' }}>
                      <Statistic
                        title="利润率"
                        value={results.profitMargin}
                        precision={2}
                        suffix="%"
                        valueStyle={{ 
                          color: isProfit ? '#52c41a' : '#ff4d4f',
                          fontWeight: 'bold'
                        }}
                      />
                    </Card>
                  </Col>
                </Row>

                {results.netProfit <= 0 && (
                  <Alert
                    message="注意"
                    description="当前配置下产品处于亏损状态，请检查成本结构"
                    type="warning"
                    showIcon
                    style={{ marginTop: 16 }}
                  />
                )}
              </Card>

              {/* 详细分解 */}
              <Card
                title="成本分解"
                size="small"
                style={{ 
                  borderRadius: 16,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
                }}
              >
                <div className="cost-breakdown">
                  <div className="breakdown-item">
                    <span className="breakdown-label">总收入</span>
                    <span className="breakdown-value positive">{formatCurrency(results.totalRevenue)}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">采购成本 (CNY)</span>
                    <span className="breakdown-value">{formatCurrency(results.totalCostCNY, 'CNY')}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">采购成本 (USD)</span>
                    <span className="breakdown-value">{formatCurrency(results.breakdown.purchaseCostUSD)}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">头程运费 (USD)</span>
                    <span className="breakdown-value">{formatCurrency(results.breakdown.shippingCostUSD)}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">亚马逊佣金</span>
                    <span className="breakdown-value">{formatCurrency(results.breakdown.amazonCommissionAmount)}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">退货处理费</span>
                    <span className="breakdown-value">{formatCurrency(results.breakdown.returnProcessingAmount)}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">其他费用</span>
                    <span className="breakdown-value">{formatCurrency(results.breakdown.totalFees)}</span>
                  </div>
                  <div className="breakdown-divider"></div>
                  <div className="breakdown-item total">
                    <span className="breakdown-label">总成本</span>
                    <span className="breakdown-value">
                      {formatCurrency(
                        results.totalCostUSD + 
                        results.breakdown.amazonCommissionAmount + 
                        results.breakdown.returnProcessingAmount + 
                        results.breakdown.totalFees
                      )}
                    </span>
                  </div>
                  <div className="breakdown-divider"></div>
                  <div className="breakdown-item profit">
                    <span className="breakdown-label">毛利润</span>
                    <span className={`breakdown-value ${results.grossProfit > 0 ? 'positive' : 'negative'}`}>
                      {formatCurrency(results.grossProfit)}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default AntdProfitCalculator;
