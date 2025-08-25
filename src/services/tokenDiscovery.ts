import { useAccount, useBalance } from 'wagmi';
import { formatUnits } from 'viem';

export interface TokenBalance {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  balance: bigint;
  formattedBalance: string;
  isNative?: boolean;
}

// 简化版Hook - 只获取原生代币余额
export function useTokenBalances(_chainId: number) {
  const { address } = useAccount();

  // 只获取原生代币 (ETH, MATIC, etc.) 余额
  const { data: nativeBalance, isLoading } = useBalance({
    address,
    query: { enabled: !!address }
  });

  // 处理结果
  const tokenBalances: TokenBalance[] = [];

  // 添加原生代币
  if (nativeBalance) {
    tokenBalances.push({
      address: 'native',
      name: nativeBalance.symbol,
      symbol: nativeBalance.symbol,
      decimals: nativeBalance.decimals,
      balance: nativeBalance.value,
      formattedBalance: formatUnits(nativeBalance.value, nativeBalance.decimals),
      isNative: true
    });
  }

  return {
    tokenBalances,
    isLoading,
    hasTokens: tokenBalances.length > 0,
    error: null
  };
}
