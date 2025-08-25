import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  CircularProgress
} from '@mui/material';
import { Send, Security, AccountBalanceWallet } from '@mui/icons-material';
import { useAccount, useWaitForTransactionReceipt, useSendTransaction, useChainId } from 'wagmi';
import { useSafeAppsSDK } from '@safe-global/safe-apps-react-sdk';
import { parseUnits, isAddress } from 'viem';

interface TokenInfo {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  balance: bigint;
}

interface TransferFormProps {
  tokenInfo: TokenInfo | null;
}

// 获取区块链浏览器链接
const getExplorerUrl = (chainId: number, txHash: string) => {
  const explorers: Record<number, string> = {
    1: 'https://etherscan.io/tx/',
    11155111: 'https://sepolia.etherscan.io/tx/',
    137: 'https://polygonscan.com/tx/',
    42161: 'https://arbiscan.io/tx/'
  };
  return explorers[chainId] ? `${explorers[chainId]}${txHash}` : `https://etherscan.io/tx/${txHash}`;
};

const TransferForm: React.FC<TransferFormProps> = ({ tokenInfo }) => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { safe, connected: safeConnected, sdk } = useSafeAppsSDK();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [walletType, setWalletType] = useState<'normal' | 'safe'>('normal');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { sendTransaction, data: nativeHash, isPending: isNativePending } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash: nativeHash
  });

  const canUseNormalWallet = isConnected && address;
  const canUseSafeWallet = safeConnected && safe;

  // 检查是否为原生代币
  const isNativeToken = tokenInfo?.address === 'native';

  // 表单验证
  const validateForm = () => {
    setError('');

    if (!tokenInfo || !isNativeToken) {
      setError('请先选择原生代币');
      return false;
    }
    if (!recipient || !isAddress(recipient)) {
      setError('请输入有效的接收地址');
      return false;
    }
    if (!amount || parseFloat(amount) <= 0) {
      setError('请输入有效的转账金额');
      return false;
    }

    if (walletType === 'normal' && !canUseNormalWallet) {
      setError('请先连接普通钱包');
      return false;
    }
    if (walletType === 'safe' && !canUseSafeWallet) {
      setError('Safe钱包未连接');
      return false;
    }

    try {
      const amountWei = parseUnits(amount, tokenInfo.decimals);
      if (amountWei > tokenInfo.balance) {
        setError('余额不足');
        return false;
      }
    } catch {
      setError('金额格式错误');
      return false;
    }

    return true;
  };

  // 普通钱包转账 - 只支持原生代币
  const handleNormalTransfer = async () => {
    if (!tokenInfo || !validateForm()) return;

    try {
      setLoading(true);
      setError('');

      const amountWei = parseUnits(amount, tokenInfo.decimals);

      // 原生代币转账
      sendTransaction({
        to: recipient as `0x${string}`,
        value: amountWei
      });
    } catch (err) {
      setError(`转账失败: ${err instanceof Error ? err.message : '未知错误'}`);
    } finally {
      setLoading(false);
    }
  };

  // Safe钱包转账 - 只支持原生代币
  const handleSafeTransfer = async () => {
    if (!tokenInfo || !safe || !validateForm()) return;

    try {
      setLoading(true);
      setError('');

      const amountWei = parseUnits(amount, tokenInfo.decimals);

      // 原生代币转账
      const txData = {
        to: recipient,
        value: amountWei.toString(),
        data: '0x'
      };

      const { safeTxHash } = await sdk.txs.send({
        txs: [txData]
      });

      setSuccess(`Safe交易已提交: ${safeTxHash}`);
      setRecipient('');
      setAmount('');
    } catch (err) {
      setError(`Safe转账失败: ${err instanceof Error ? err.message : '未知错误'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 立即显示处理状态，减少感知延迟
    setLoading(true);
    setError('');

    // 使用 setTimeout 确保 UI 立即更新
    setTimeout(() => {
      if (walletType === 'normal') {
        handleNormalTransfer();
      } else {
        handleSafeTransfer();
      }
    }, 10);
  };

  // 监听交易确认
  React.useEffect(() => {
    if (isConfirmed && nativeHash) {
      setSuccess(`转账成功！交易哈希: ${nativeHash}`);
      setRecipient('');
      setAmount('');
    }
  }, [isConfirmed, nativeHash]);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Send />
          转账
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* 钱包类型选择 */}
          {(canUseNormalWallet || canUseSafeWallet) && (
            <FormControl>
              <FormLabel>选择钱包类型</FormLabel>
              <RadioGroup value={walletType} onChange={e => setWalletType(e.target.value as 'normal' | 'safe')} row>
                <FormControlLabel
                  value="normal"
                  control={<Radio />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AccountBalanceWallet />
                      普通钱包
                    </Box>
                  }
                  disabled={!canUseNormalWallet}
                />
                <FormControlLabel
                  value="safe"
                  control={<Radio />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Security />
                      Safe多签钱包
                    </Box>
                  }
                  disabled={!canUseSafeWallet}
                />
              </RadioGroup>
            </FormControl>
          )}

          {/* 接收地址 */}
          <TextField
            label="接收地址"
            value={recipient}
            onChange={e => setRecipient(e.target.value)}
            placeholder="0x..."
            fullWidth
            required
          />

          {/* 转账金额 */}
          <TextField
            label={`转账金额 ${tokenInfo ? `(${tokenInfo.symbol})` : ''}`}
            value={amount}
            onChange={e => setAmount(e.target.value)}
            type="number"
            slotProps={{ htmlInput: { step: 'any', min: '0' } }}
            fullWidth
            required
            helperText={
              tokenInfo
                ? `余额: ${(Number(tokenInfo.balance) / Math.pow(10, tokenInfo.decimals)).toFixed(6)} ${
                    tokenInfo.symbol
                  }`
                : ''
            }
          />

          {/* 错误提示 */}
          {error && (
            <Alert severity="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {/* 交易状态提示 */}
          {isNativePending && (
            <Alert severity="info">
              <Typography variant="body2">🔄 交易已提交，等待确认...</Typography>
              {nativeHash && (
                <Typography variant="body2" sx={{ mt: 1, fontFamily: 'monospace', fontSize: '0.75rem' }}>
                  交易哈希: {nativeHash}
                </Typography>
              )}
            </Alert>
          )}

          {isConfirming && (
            <Alert severity="warning">
              <Typography variant="body2">⏳ 交易确认中，请稍候...</Typography>
            </Alert>
          )}

          {/* 成功提示 */}
          {success && (
            <Alert severity="success" onClose={() => setSuccess('')}>
              <Typography variant="body2" gutterBottom>
                {success.includes('交易哈希') ? '✅ 转账成功！' : success}
              </Typography>
              {success.includes('交易哈希') && (
                <Box sx={{ mt: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: 'monospace',
                      fontSize: '0.75rem',
                      wordBreak: 'break-all',
                      p: 1,
                      bgcolor: 'rgba(0,0,0,0.05)',
                      borderRadius: 1,
                      mb: 1
                    }}
                  >
                    {success.split('交易哈希: ')[1]}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      const txHash = success.split('交易哈希: ')[1];
                      window.open(getExplorerUrl(chainId, txHash), '_blank');
                    }}
                    sx={{ fontSize: '0.75rem' }}
                  >
                    在区块链浏览器中查看
                  </Button>
                </Box>
              )}
            </Alert>
          )}

          {/* 提交按钮 */}
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={
              !tokenInfo ||
              !isNativeToken ||
              loading ||
              isNativePending ||
              isConfirming ||
              (!canUseNormalWallet && !canUseSafeWallet)
            }
            startIcon={loading || isNativePending || isConfirming ? <CircularProgress size={20} /> : <Send />}
          >
            {loading || isNativePending || isConfirming ? '处理中...' : '发送转账'}
          </Button>

          {/* 状态提示 */}
          {!canUseNormalWallet && !canUseSafeWallet && (
            <Alert severity="warning">请先连接钱包或在Safe环境中打开此应用</Alert>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default TransferForm;
