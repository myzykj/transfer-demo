import React from 'react';
import { useAccount } from 'wagmi';
import { useSafeAppsSDK } from '@safe-global/safe-apps-react-sdk';
import { Card, CardContent, Typography, Box, Alert } from '@mui/material';
import { AccountBalanceWallet, Security } from '@mui/icons-material';
import SimpleWalletConnect from './SimpleWalletConnect';

const WalletConnection: React.FC = () => {
  const { isConnected } = useAccount();
  const { safe, connected: safeConnected } = useSafeAppsSDK();

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AccountBalanceWallet />
          钱包连接状态
        </Typography>

        {/* Safe钱包状态 */}
        {safeConnected && safe ? (
          <Alert severity="success" sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Security />
              <Typography variant="subtitle1">Safe多签钱包已连接</Typography>
            </Box>
            <Typography variant="body2">Safe地址: {safe.safeAddress}</Typography>
            <Typography variant="body2">
              网络: {safe.chainId} | 阈值: {safe.threshold}/{safe.owners?.length}
            </Typography>
          </Alert>
        ) : (
          <Alert severity="info" sx={{ mb: 2 }}>
            <Typography variant="body2">
              当前在普通浏览器环境中运行。要使用Safe多签功能，请在Safe钱包中打开此应用。
            </Typography>
          </Alert>
        )}

        {/* 普通钱包连接 */}
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            普通钱包连接
          </Typography>
          <SimpleWalletConnect />
        </Box>

        {/* 双重钱包状态 */}
        {safeConnected && isConnected && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🎉 双重钱包模式：您同时连接了Safe钱包和普通钱包！ 转账时可以选择使用哪种钱包。
            </Typography>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default WalletConnection;
