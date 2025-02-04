import { ChainSymbol } from '../constants';
import { Wallet } from '@/interfaces';
import { JwtVerifiedCredential } from '@dynamic-labs/sdk-api-core';

export const getFractionDigits = (amount: number): number => {
  if (amount === 0) {
    return 0;
  }
  if (Math.abs(amount) >= 1) {
    return 2;
  }

  const leadingZeros = Math.floor(Math.abs(Math.log10(Math.abs(amount))));

  return leadingZeros + 3;
};

export const formatCurrency = (
  amount: number = 0,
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

/**
 * Format a number as a percentage.
 * @param {number} [percent=0] the number to format
 * @returns {string} the formatted percentage
 * @example
 * formatPercent(0.5) // '50%'
 * formatPercent(-0.5) // '-50%'
 * formatPercent(Infinity) // '100%'
 * formatPercent(NaN) // '0%'
 * formatPercent(1.2345) // '123.45%'
 * formatPercent(0.000006) // '0.00%'
 */
export const formatPercent = (percent: number = 0) => {
  if (!Number.isFinite(percent)) {
    return '0%';
  }

  if (percent > Number.MAX_SAFE_INTEGER) {
    return '100%';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    maximumFractionDigits: 2,
  }).format(percent);
};

export const formatNumberShort = (amount = 0) => {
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

  return `${isNegative ? '-' : ''}${formattedNumber}${units[unitIndex]}`;
};

export const formatQuantity = (amount: number | string = 0) => {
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

export const formatAccountWallets = (wallets: Wallet[]) => {
  const solanaWallets = wallets.find(
    wallet => wallet.chainType === ChainSymbol.Solana && wallet.isActive,
  );

  const EvmWallets = wallets.find(
    wallet => wallet.chainType === ChainSymbol.EVM && wallet.isActive,
  );

  return {
    solanaAddress: solanaWallets?.isEmbedded
      ? solanaWallets?.publicAddress
      : solanaWallets?.eoaSignerAddress,
    evmAddress: EvmWallets?.isEmbedded
      ? EvmWallets?.publicAddress
      : EvmWallets?.eoaSignerAddress,
    isSolanaEmbedded: solanaWallets?.isEmbedded,
    isEvmEmbedded: EvmWallets?.isEmbedded,
  };
};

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

export const formatCapitalize = (text: string) => {
  if (text.length === 0) return '';

  return text[0].toUpperCase() + text.slice(1).toLowerCase();
};

export function formatTextList(
  list: string[],
  conjunction: 'and' | 'or' = 'and',
) {
  if (list.length === 0) return '';
  if (list.length === 1) return list[0];
  if (list.length === 2) return list.join(` ${conjunction} `);
  return `${list.slice(0, -1).join(', ')}, ${conjunction} ${list.at(-1)}`;
}

export const formatTimeShort = (timestamp: string) => {
  const date = new Date(timestamp);
  let hours = date.getHours();
  const minutes = date.getMinutes();

  const isPM = hours >= 12;
  hours = hours % 12 || 12;

  return `${hours}:${minutes.toString().padStart(2, '0')} ${isPM ? 'PM' : 'AM'}`;
};

export const formatDateShort = (timestamp: string) => {
  const date = new Date(timestamp);
  const today = new Date();

  // Get the date for yesterday
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  // Check if the timestamp is yesterday
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isYesterday) {
    return 'Yesterday';
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatSelectedDate = (date: Date | null) => {
  if (!date) return '';
  return date.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  });
};

export function limitDecimals(amount: string | number, decimals = 10) {
  const amountStr = typeof amount === 'number' ? amount.toString() : amount;
  const [integer, fractional] = amountStr.split('.');

  if (fractional) {
    const trimmedFractional = fractional.slice(0, decimals).replace(/0+$/, '');
    return trimmedFractional ? `${integer}.${trimmedFractional}` : integer;
  }

  return integer;
}
// Convert firstVisit to month and year
export const formatDateToMonthYear = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
};

export const formatExperience = (experience: number) => {
  return experience > 0 ? `${formatNumberShort(experience)} XP` : '0 XP';
};

export const formatAmountValue = (amount: number = 0, showUSD = false) => {
  // Convert to string to handle decimal precision
  const numStr = amount.toString();
  const [integerPart, decimalPart] = numStr.split('.');

  let result = integerPart;
  if (decimalPart) {
    const trimmedDecimal = decimalPart
      .slice(0, showUSD ? 2 : 6)
      .replace(/0+$/, ''); // Remove trailing zeros

    if (trimmedDecimal) {
      result += `.${trimmedDecimal}`;
    }
  }

  return showUSD ? `$${result}` : result;
};

export const formatChainString = (chain?: string) => {
  switch (chain) {
    case 'eip155':
      return 'EVM';
    case 'solana':
      return 'SOL';
    default:
      return chain;
  }
};

export const formatDynamicCredentialsToWallets = (
  credentials: JwtVerifiedCredential[],
) => {
  const wallets = credentials
    ?.map(({ id, chain, address, walletName }) => {
      if (!chain || !address || !walletName) return;
      return {
        chain: formatChainString(chain),
        additionalAddresses: [],
        address,
        id,
        key: walletName,
        isAuthenticated: true, // Assume all credentials are authenticated
      };
    })
    ?.filter(Boolean);

  return wallets;
};

export const formatValue = (value: string | number | [number, number]) => {
  if (typeof value === 'string') {
    return value;
  }
  if (Array.isArray(value)) {
    const a = formatCurrency(value[0], 'USD');
    const b = formatCurrency(value[1], 'USD');
    if (a === b) {
      return a;
    }
    return `${a} - ${b}`;
  }

  if (value > 0 && value < 0.01) {
    // Otherwise it'll be displayed as $0.00
    return '<$0.01';
  }

  return formatCurrency(value, 'USD');
};
