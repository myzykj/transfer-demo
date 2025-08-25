import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, sepolia, polygon, arbitrum } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'ERC-20 Transfer DApp',
  projectId: '2f05a4b1fc26529c9a7b2dc17388c1e4', // 临时项目ID，生产环境请替换
  chains: [mainnet, sepolia, polygon, arbitrum],
  ssr: false
});

// 移除预设代币，让用户输入他们实际拥有的代币地址

// ERC-20 ABI (简化版)
export const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function transferFrom(address from, address to, uint256 amount) returns (bool)',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
  'event Approval(address indexed owner, address indexed spender, uint256 value)'
] as const;
