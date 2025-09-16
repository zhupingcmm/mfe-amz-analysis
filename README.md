# React + TypeScript + Vite

这是一个使用 React、TypeScript 和 Vite 构建的现代前端项目。

## 技术栈

- **React 18** - 用于构建用户界面的 JavaScript 库
- **TypeScript** - 为 JavaScript 添加静态类型检查
- **Vite** - 快速的前端构建工具
- **ESLint** - 代码质量和风格检查工具

## 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

项目将在 `http://localhost:3000` 启动，支持热模块替换 (HMR)。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 项目结构

```
react-ts-app/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .eslintrc.cjs
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 功能特性

- ⚡️ 极速的开发体验，得益于 Vite
- 🔥 热模块替换 (HMR)
- 📦 TypeScript 支持
- 🎯 ESLint 代码检查
- 🏗️ 优化的生产构建
- 📱 现代化的 React 18 特性

## 开发建议

- 使用 TypeScript 的严格模式来获得更好的类型安全
- 遵循 ESLint 规则保持代码质量
- 利用 Vite 的快速热重载进行高效开发
