import React, { useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider
} from '@mui/material';
import { Token, AccountBalanceWallet } from '@mui/icons-material';
import { useAccount, useChainId } from 'wagmi';
import { useTokenBalances } from '../services/tokenDiscovery';

interface TokenInfo {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  balance: bigint;
}

interface TokenBalance {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  balance: bigint;
  formattedBalance: string;
  isNative?: boolean;
}

interface TokenSelectorProps {
  selectedToken: string;
  onTokenChange: (token: string) => void;
  onTokenInfoChange: (tokenInfo: TokenInfo | null) => void;
}

const TokenSelector: React.FC<TokenSelectorProps> = ({ selectedToken, onTokenChange, onTokenInfoChange }) => {
  const { address } = useAccount();
  const chainId = useChainId();

  // 获取原生代币余额
  const { tokenBalances, isLoading: isLoadingBalances, hasTokens } = useTokenBalances(chainId);

  // 处理代币选择
  const handleTokenSelect = (token: TokenBalance) => {
    const tokenInfo: TokenInfo = {
      address: token.address,
      name: token.name,
      symbol: token.symbol,
      decimals: token.decimals,
      balance: token.balance
    };

    onTokenChange(token.address);
    onTokenInfoChange(tokenInfo);
  };

  // 如果选中的是原生代币，设置代币信息
  useEffect(() => {
    if (selectedToken === 'native' && tokenBalances.length > 0) {
      const nativeToken = tokenBalances.find(token => token.isNative);
      if (nativeToken) {
        onTokenInfoChange({
          address: nativeToken.address,
          name: nativeToken.name,
          symbol: nativeToken.symbol,
          decimals: nativeToken.decimals,
          balance: nativeToken.balance
        });
      }
    }
  }, [selectedToken, tokenBalances, onTokenInfoChange]);

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Token />
          选择代币
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* 加载状态 */}
          {isLoadingBalances && address && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2 }}>
              <CircularProgress size={20} />
              <Typography variant="body2">正在加载您的原生代币...</Typography>
            </Box>
          )}

          {/* 原生代币显示 */}
          {hasTokens && !isLoadingBalances && (
            <Box>
              <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccountBalanceWallet fontSize="small" />
                您的原生代币
              </Typography>
              <List sx={{ bgcolor: 'background.paper', borderRadius: 1, border: 1, borderColor: 'divider' }}>
                {tokenBalances.map((token, index) => (
                  <React.Fragment key={token.address}>
                    <ListItem disablePadding>
                      <ListItemButton
                        selected={selectedToken === token.address}
                        onClick={() => handleTokenSelect(token)}
                      >
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'primary.main' }}>{token.symbol.slice(0, 2)}</Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ fontWeight: 'medium' }}>{token.symbol}</span>
                              <Chip label="原生" size="small" color="primary" />
                            </span>
                          }
                          secondary={
                            <span>
                              <span style={{ display: 'block', color: 'rgba(0, 0, 0, 0.6)' }}>{token.name}</span>
                              <span style={{ display: 'block', color: '#1976d2', fontWeight: 'medium' }}>
                                余额: {parseFloat(token.formattedBalance).toFixed(6)} {token.symbol}
                              </span>
                            </span>
                          }
                        />
                      </ListItemButton>
                    </ListItem>
                    {index < tokenBalances.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </Box>
          )}

          {/* 没有连接钱包时的提示 */}
          {!address && (
            <Alert severity="info">
              <Typography variant="body2">请先连接您的钱包查看可用的原生代币</Typography>
            </Alert>
          )}

          {/* 没有代币时的提示 */}
          {!hasTokens && !isLoadingBalances && address && (
            <Alert severity="warning">
              <Typography variant="body2">未检测到原生代币余额，请检查网络连接或切换到其他网络</Typography>
            </Alert>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default TokenSelector;
