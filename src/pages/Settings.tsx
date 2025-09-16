import React from 'react';
import { Card, Row, Col, Typography, Empty } from 'antd';
import { SettingOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const Settings: React.FC = () => {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <Title level={2}>
        <SettingOutlined /> 设置
      </Title>
      <Paragraph>
        配置您的个人偏好和系统设置。
      </Paragraph>
      
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Card>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="设置功能正在开发中，敬请期待！"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Settings;
