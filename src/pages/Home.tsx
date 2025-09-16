import React from 'react';
import { Card, Row, Col, Typography, Button, Space, Statistic } from 'antd';
import { Link } from 'react-router-dom';
import {
  CalculatorOutlined,
  BarChartOutlined,
  TrophyOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import './Home.css';

const { Title, Paragraph } = Typography;

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <Row gutter={[32, 32]} align="middle">
          <Col xs={24} lg={12}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <Title level={1} className="hero-title">
                亚马逊业务分析平台
              </Title>
              <Paragraph className="hero-description">
                专业的亚马逊卖家工具集，帮助您精确计算利润、分析数据、优化业务决策。
                提供全面的成本分析和利润预测，让您的亚马逊业务更加高效盈利。
              </Paragraph>
              <Space size="large">
                <Link to="/profit-calculator">
                  <Button
                    type="primary"
                    size="large"
                    icon={<CalculatorOutlined />}
                    className="cta-button"
                  >
                    开始计算利润
                  </Button>
                </Link>
                <Link to="/analytics">
                  <Button
                    size="large"
                    icon={<BarChartOutlined />}
                    className="secondary-button"
                  >
                    查看分析
                  </Button>
                </Link>
              </Space>
            </Space>
          </Col>
          <Col xs={24} lg={12}>
            <div className="hero-stats">
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Card className="stat-card">
                    <Statistic
                      title="计算精度"
                      value={99.9}
                      precision={1}
                      suffix="%"
                      valueStyle={{ color: '#52c41a' }}
                    />
                  </Card>
                </Col>
                <Col span={12}>
                  <Card className="stat-card">
                    <Statistic
                      title="支持币种"
                      value={50}
                      suffix="+"
                      valueStyle={{ color: '#1890ff' }}
                    />
                  </Card>
                </Col>
                <Col span={12}>
                  <Card className="stat-card">
                    <Statistic
                      title="用户满意度"
                      value={4.9}
                      precision={1}
                      suffix="/5.0"
                      valueStyle={{ color: '#faad14' }}
                    />
                  </Card>
                </Col>
                <Col span={12}>
                  <Card className="stat-card">
                    <Statistic
                      title="处理速度"
                      value={0.1}
                      precision={1}
                      suffix="秒"
                      valueStyle={{ color: '#722ed1' }}
                    />
                  </Card>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </div>

      <div className="features-section">
        <Title level={2} style={{ textAlign: 'center', marginBottom: 48 }}>
          核心功能
        </Title>
        <Row gutter={[32, 32]}>
          <Col xs={24} md={8}>
            <Card className="feature-card" hoverable>
              <div className="feature-icon">
                <CalculatorOutlined />
              </div>
              <Title level={4}>利润计算器</Title>
              <Paragraph>
                精确计算亚马逊产品利润，包含所有费用项目：佣金、FBA费用、广告成本、
                汇率转换等，帮助您做出明智的定价决策。
              </Paragraph>
              <Link to="/profit-calculator">
                <Button type="primary" block>
                  立即使用
                </Button>
              </Link>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="feature-card" hoverable>
              <div className="feature-icon">
                <BarChartOutlined />
              </div>
              <Title level={4}>数据分析</Title>
              <Paragraph>
                深度分析您的产品数据，提供可视化图表和趋势分析，
                帮助您识别最佳销售机会和优化空间。
              </Paragraph>
              <Link to="/analytics">
                <Button type="primary" block>
                  查看分析
                </Button>
              </Link>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="feature-card" hoverable>
              <div className="feature-icon">
                <TrophyOutlined />
              </div>
              <Title level={4}>业绩优化</Title>
              <Paragraph>
                基于历史数据和市场趋势，为您提供个性化的业务优化建议，
                提升销售表现和利润率。
              </Paragraph>
              <Button type="primary" block disabled>
                即将推出
              </Button>
            </Card>
          </Col>
        </Row>
      </div>

      <div className="cta-section">
        <Card className="cta-card">
          <Row align="middle" gutter={32}>
            <Col xs={24} lg={16}>
              <Space direction="vertical" size="small">
                <Title level={3} style={{ margin: 0 }}>
                  <RocketOutlined /> 准备好提升您的亚马逊业务了吗？
                </Title>
                <Paragraph style={{ margin: 0, fontSize: '16px' }}>
                  立即开始使用我们的专业工具，让数据驱动您的业务决策
                </Paragraph>
              </Space>
            </Col>
            <Col xs={24} lg={8} style={{ textAlign: 'right' }}>
              <Link to="/profit-calculator">
                <Button
                  type="primary"
                  size="large"
                  icon={<CalculatorOutlined />}
                  className="cta-button"
                >
                  开始计算
                </Button>
              </Link>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  );
};

export default Home;
