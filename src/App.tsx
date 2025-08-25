import { useState } from 'react';
import { Container, Typography, Box, AppBar, Toolbar, useTheme, useMediaQuery } from '@mui/material';
import { AccountBalance } from '@mui/icons-material';
import WalletConnection from './components/WalletConnection';
import TokenSelector from './components/TokenSelector';
import TransferForm from './components/TransferForm';

interface TokenInfo {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  balance: bigint;
}

function App() {
  const [selectedToken, setSelectedToken] = useState('');
  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* 顶部导航栏 */}
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <AccountBalance sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            原生代币转账 DApp
          </Typography>
          <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
            支持普通钱包 & Safe多签钱包
          </Typography>
        </Toolbar>
      </AppBar>

      {/* 主要内容 */}
      <Container
        maxWidth="md"
        sx={{
          py: { xs: 2, sm: 4 },
          px: { xs: 1, sm: 2 }
        }}
      >
        {/* 标题和说明 */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant={isMobile ? 'h4' : 'h3'} component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            原生代币转账
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            安全、便捷的原生代币转账工具，支持ETH、MATIC等原生代币转账，兼容普通钱包和Safe多签钱包。
          </Typography>
        </Box>

        {/* 功能区域 */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* 钱包连接状态 */}
          <WalletConnection />

          {/* 代币选择 */}
          <TokenSelector
            selectedToken={selectedToken}
            onTokenChange={setSelectedToken}
            onTokenInfoChange={setTokenInfo}
          />

          {/* 转账表单 */}
          <TransferForm tokenInfo={tokenInfo} />
        </Box>

        {/* 底部说明 */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            🔒 此应用支持Safe多签钱包，为您的资产提供额外的安全保障
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            💡 在Safe钱包中打开此应用可享受多签安全功能
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default App;
