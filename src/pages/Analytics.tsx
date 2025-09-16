import React from 'react';
import { Card, Row, Col, Typography, Empty } from 'antd';
import { BarChartOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const Analytics: React.FC = () => {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <Title level={2}>
        <BarChartOutlined /> 数据分析
      </Title>
      <Paragraph>
        深度分析您的亚马逊业务数据，提供可视化图表和趋势分析。
      </Paragraph>
      
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Card>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="数据分析功能正在开发中，敬请期待！"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Analytics;
