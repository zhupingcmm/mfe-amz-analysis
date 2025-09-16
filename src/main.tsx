import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import App from './App.tsx'
import './index.css'
import 'antd/dist/reset.css'

const theme = {
  token: {
    colorPrimary: '#667eea',
    colorSuccess: '#00b894',
    colorWarning: '#fdcb6e',
    colorError: '#e84393',
    borderRadius: 12,
    fontSize: 16,
  },
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider theme={theme}>
      <App />
    </ConfigProvider>
  </React.StrictMode>,
)
