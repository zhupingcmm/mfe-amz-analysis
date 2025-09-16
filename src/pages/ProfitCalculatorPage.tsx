import React from 'react';
import { Typography } from 'antd';
import { CalculatorOutlined } from '@ant-design/icons';
import AntdProfitCalculator from '../components/AntdProfitCalculator';

const { Title, Paragraph } = Typography;

const ProfitCalculatorPage: React.FC = () => {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={2}>
          <CalculatorOutlined /> 亚马逊利润计算器
        </Title>
        <Paragraph>
          精确计算您的亚马逊产品利润，包含所有费用项目和汇率转换。
        </Paragraph>
      </div>
      <AntdProfitCalculator />
    </div>
  );
};

export default ProfitCalculatorPage;
