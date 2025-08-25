# Transfer Demo

一个基于 Web3 技术的原生代币转账演示应用，支持普通钱包和 Safe 多签钱包。

## 🚀 功能特性

- **多钱包支持**: 支持 MetaMask 等普通钱包和 Safe 多签钱包
- **原生代币转账**: 支持 ETH、MATIC 等原生代币转账
- **多链支持**: 支持以太坊主网、Sepolia、Polygon、Arbitrum
- **安全转账**: 简单高效的原生代币转账功能
- **响应式设计**: 适配桌面和移动设备

## 🛠️ 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite
- **UI 库**: Material-UI (MUI)
- **Web3 集成**: Wagmi + Viem
- **多签钱包**: Safe Apps SDK
- **状态管理**: TanStack React Query

## 📦 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3005 查看应用

### 构建生产版本

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

## 🔧 配置

### 钱包项目 ID

在 `src/config/wagmi.ts` 中更新您的 WalletConnect 项目 ID：

```typescript
export const config = getDefaultConfig({
  appName: '原生代币转账 DApp',
  projectId: 'YOUR_PROJECT_ID_HERE', // 替换为您的项目ID
  chains: [mainnet, sepolia, polygon, arbitrum],
  ssr: false
});
```

### 支持的网络

当前支持以下网络：

- Ethereum Mainnet
- Sepolia (测试网)
- Polygon
- Arbitrum

## 📱 使用方法

### 1. 连接钱包

- 点击"连接钱包"按钮连接 MetaMask 等钱包
- 或在 Safe 钱包中直接打开此应用

### 2. 查看余额

- 应用会自动显示您的原生代币（ETH/MATIC 等）余额

### 3. 发送转账

- 输入接收地址和转账金额
- 选择使用普通钱包或 Safe 多签钱包
- 确认交易

## 🔒 Safe 多签钱包

当在 Safe 钱包环境中使用时，应用会：

- 自动检测 Safe 环境
- 显示 Safe 钱包信息（地址、阈值等）
- 支持通过 Safe 发起多签交易

## 📝 开发说明

### 项目结构

```
src/
├── components/          # React 组件
│   ├── WalletConnection.tsx    # 钱包连接状态
│   ├── SimpleWalletConnect.tsx # 普通钱包连接
│   ├── TokenSelector.tsx       # 代币选择器
│   └── TransferForm.tsx        # 转账表单
├── config/
│   └── wagmi.ts        # Wagmi 配置
├── services/
│   └── tokenDiscovery.ts # 原生代币余额查询
└── App.tsx             # 主应用组件
```

### 环境变量

创建 `.env.local` 文件：

```
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

## 🚀 部署

应用可以部署到任何静态文件托管服务：

- Vercel
- Netlify
- GitHub Pages
- IPFS

确保在生产环境中使用 HTTPS，因为钱包连接需要安全上下文。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## ⚠️ 免责声明

此项目仅用于演示目的，专注于原生代币转账功能。在生产环境中使用前，请确保进行充分的安全审计和测试。
