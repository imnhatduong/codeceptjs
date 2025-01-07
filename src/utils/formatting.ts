import { ChainSymbol } from '../constants';
import { Wallet } from '@/interfaces';

const getFractionDigits = (amount: number) => {
  if (amount === 0) return 0;
  if (Math.abs(amount) >= 1) return 2;

  const leadingZeros = Math.floor(Math.abs(Math.log10(Math.abs(amount))));

  return leadingZeros + 3;
};

export const formatCurrency = (
  amount: number,
  currency = 'USD',
  { fractionDigits: providedFractionDigits }: { fractionDigits?: number } = {},
) => {
  const fractionDigits = providedFractionDigits ?? getFractionDigits(amount);

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
};

export const formatPercent = (percent: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'percent',
    maximumFractionDigits: 2,
  }).format(percent);

export function formatNumberShort(amount: number) {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export const formatQuantity = (amount: number | string) => {
  const amountNumber =
    typeof amount === 'string' ? Number.parseFloat(amount) : amount;

  if (amountNumber >= 1000) {
    return formatNumberShort(amountNumber);
  }

  const fractionDigits = getFractionDigits(amountNumber);

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amountNumber);
};

export const formatAccountWallets = (wallets: Wallet[]) => ({
  solanaAddress: wallets.find(wallet => wallet.chainType === ChainSymbol.Solana)
    ?.publicAddress,
  evmAddress: wallets.find(wallet => wallet.chainType === ChainSymbol.EVM)
    ?.publicAddress,
});

export const formatUsdShort = (amount: number) => {
  const isNegative = amount < 0;
  const absNumber = Math.abs(amount);
  const units = ['', 'K', 'M', 'B', 'T'];
  let unitIndex = 0;
  let num = absNumber;

  while (num >= 1000 && unitIndex < units.length - 1) {
    num /= 1000;
    unitIndex++;
  }

  const formattedNumber = num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  const formattedCurrency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(formattedNumber));

  return `${isNegative ? '-' : ''}${formattedCurrency}${units[unitIndex]}`;
};

export const formatTwitter = (link: string) => {
  return `@${link.replace(/^@|^https?:\/\/(twitter|x)\.com\//i, '')}`;
};

export const formatUrl = (url: string) => {
  return url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '');
};
