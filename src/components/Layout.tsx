import React from 'react';
import { Layout as AntLayout, Menu, Typography, Space } from 'antd';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  HomeOutlined,
  CalculatorOutlined,
  BarChartOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import './Layout.css';

const { Header, Content, Sider } = AntLayout;
const { Title } = Typography;

const Layout: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">首页</Link>,
    },
    {
      key: '/profit-calculator',
      icon: <CalculatorOutlined />,
      label: <Link to="/profit-calculator">利润计算器</Link>,
    },
    {
      key: '/analytics',
      icon: <BarChartOutlined />,
      label: <Link to="/analytics">数据分析</Link>,
    },
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: <Link to="/settings">设置</Link>,
    },
  ];

  return (
    <AntLayout className="app-layout">
      <Sider
        width={250}
        className="app-sider"
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div className="logo">
          <Space>
            <CalculatorOutlined style={{ fontSize: '24px', color: '#667eea' }} />
            <Title level={4} style={{ margin: 0, color: '#fff' }}>
              AMZ 分析
            </Title>
          </Space>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          className="app-menu"
        />
      </Sider>
      <AntLayout>
        <Header className="app-header">
          <div className="header-content">
            <Title level={3} style={{ margin: 0, color: '#2c3e50' }}>
              亚马逊业务分析平台
            </Title>
          </div>
        </Header>
        <Content className="app-content">
          <div className="content-wrapper">
            <Outlet />
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;
