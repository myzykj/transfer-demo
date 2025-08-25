import React from 'react';
import { Button, Box, Typography, Alert } from '@mui/material';
import { AccountBalanceWallet } from '@mui/icons-material';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors';

const SimpleWalletConnect: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    connect({ connector: injected() });
  };

  if (isConnected && address) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AccountBalanceWallet color="primary" />
          <Typography variant="body2">
            已连接: {address.slice(0, 6)}...{address.slice(-4)}
          </Typography>
        </Box>
        <Button variant="outlined" size="small" onClick={() => disconnect()}>
          断开连接
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Button
        variant="contained"
        startIcon={<AccountBalanceWallet />}
        onClick={handleConnect}
        disabled={isPending}
        size="large"
      >
        {isPending ? '连接中...' : '连接钱包'}
      </Button>
      
      {!isConnected && (
        <Alert severity="info" sx={{ fontSize: '0.875rem' }}>
          <Typography variant="body2">
            请确保已安装 MetaMask 或其他兼容的以太坊钱包
          </Typography>
        </Alert>
      )}
    </Box>
  );
};

export default SimpleWalletConnect;
