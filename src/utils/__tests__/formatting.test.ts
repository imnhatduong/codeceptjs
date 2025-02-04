import { ChainSymbol } from '@/constants';
import {
  formatAccountWallets,
  formatAmountValue,
  formatCapitalize,
  formatChainString,
  formatCurrency,
  formatDateShort,
  formatDateToMonthYear,
  formatDynamicCredentialsToWallets,
  formatExperience,
  formatNumberShort,
  formatPercent,
  formatQuantity,
  formatSelectedDate,
  formatTextList,
  formatTimeShort,
  formatTwitter,
  formatUrl,
  formatUsdShort,
  formatValue,
  getFractionDigits,
  limitDecimals,
} from '../formatting';
import {
  JwtVerifiedCredential,
  JwtVerifiedCredentialFormatEnum,
} from '@dynamic-labs/sdk-api-core';

jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn().mockImplementation(() => ({
    toString: jest.fn().mockReturnValue('mockedPublicKeyString'),
  })),
}));

describe('formatNumberShort', () => {
  it('formats positive numbers correctly', () => {
    expect(formatNumberShort(1500)).toBe('1.5K');
    expect(formatNumberShort(9999)).toBe('10K');
    expect(formatNumberShort(1000000)).toBe('1M');
    expect(formatNumberShort(2500000000)).toBe('2.5B');
    expect(formatNumberShort(1000000000000)).toBe('1T');
  });

  it('formats negative numbers correctly', () => {
    expect(formatNumberShort(-1500)).toBe('-1.5K');
    expect(formatNumberShort(-9999)).toBe('-10K');
    expect(formatNumberShort(-1000000)).toBe('-1M');
    expect(formatNumberShort(-2500000000)).toBe('-2.5B');
    expect(formatNumberShort(-1000000000000)).toBe('-1T');
  });

  it('formats numbers less than 1000 correctly', () => {
    expect(formatNumberShort(500)).toBe('500');
    expect(formatNumberShort(999)).toBe('999');
  });

  it('handles zero correctly', () => {
    expect(formatNumberShort(0)).toBe('0');
  });

  it('formats large numbers correctly with up to 2 decimal places', () => {
    expect(formatNumberShort(1234567)).toBe('1.23M');
    expect(formatNumberShort(987654321)).toBe('987.65M');
  });
});

describe('getFractionDigits', () => {
  test('returns 0 when amount is 0', () => {
    expect(getFractionDigits(0)).toBe(0);
  });

  test('returns 2 when amount is a positive integer', () => {
    expect(getFractionDigits(5)).toBe(2);
  });

  test('returns 2 when amount is a negative integer', () => {
    expect(getFractionDigits(-5)).toBe(2);
  });

  test('returns 2 when amount is a positive decimal greater than or equal to 1', () => {
    expect(getFractionDigits(1.5)).toBe(2);
  });

  test('returns 2 when amount is a negative decimal greater than or equal to 1', () => {
    expect(getFractionDigits(-1.5)).toBe(2);
  });

  test('returns leading zeros + 3 when amount is a positive decimal less than 1', () => {
    expect(getFractionDigits(0.005)).toBe(5);
  });
});

describe('formatCurrency', () => {
  test('formats with default parameters', () => {
    expect(formatCurrency()).toBe('$0');
  });

  test('formats with specified currency', () => {
    expect(formatCurrency(1000, 'EUR')).toBe('€1,000.00');
  });

  test('formats with specified fractionDigits', () => {
    expect(formatCurrency(1234.567, 'USD', { fractionDigits: 1 })).toBe(
      '$1,234.6',
    );
  });

  test('formats positive integer amount', () => {
    expect(formatCurrency(1000)).toBe('$1,000.00');
  });

  test('formats negative integer amount', () => {
    expect(formatCurrency(-1000)).toBe('-$1,000.00');
  });

  test('formats positive decimal amount', () => {
    expect(formatCurrency(1234.567)).toBe('$1,234.57');
  });

  test('formats negative decimal amount', () => {
    expect(formatCurrency(-1234.567)).toBe('-$1,234.57');
  });
});

describe('formatPercent', () => {
  test('formats with default parameter', () => {
    expect(formatPercent()).toBe('0%');
  });

  test('formats a finite number', () => {
    expect(formatPercent(0.25)).toBe('25%');
  });

  test('formats a non-finite number (Infinity)', () => {
    expect(formatPercent(Infinity)).toBe('0%');
  });

  test('formats a number greater than Number.MAX_SAFE_INTEGER', () => {
    expect(formatPercent(Number.MAX_SAFE_INTEGER + 1)).toBe('100%');
  });

  test('formats a negative number', () => {
    expect(formatPercent(-0.25)).toBe('-25%');
  });

  test('formats a number with more than two decimal places', () => {
    expect(formatPercent(0.12345)).toBe('12.35%');
  });
});

describe('formatQuantity', () => {
  test('formats with default parameter', () => {
    expect(formatQuantity()).toBe('0');
  });

  test('formats with a string number', () => {
    expect(formatQuantity('123.45')).toBe('123.45');
  });

  test('formats a number greater than or equal to 1000', () => {
    expect(formatQuantity(1000)).toBe('1K');
  });

  test('formats a number less than 1000', () => {
    expect(formatQuantity(999.99)).toBe('999.99');
  });

  test('formats a negative number', () => {
    expect(formatQuantity(-123.45)).toBe('-123.45');
  });

  test('formats a number with decimal places', () => {
    expect(formatQuantity(123.456)).toBe('123.46');
  });
});

describe('formatAccountWallets', () => {
  test('returns empty addresses with empty wallets array', () => {
    const result = formatAccountWallets([]);
    expect(result).toEqual({
      solanaAddress: undefined,
      evmAddress: undefined,
      isSolanaEmbedded: undefined,
      isEvmEmbedded: undefined,
    });
  });

  test('returns Solana address when only Solana wallets are present', () => {
    const wallets = [
      {
        chainType: ChainSymbol.Solana,
        isActive: true,
        isEmbedded: true,
        publicAddress: 'solanaPublicAddress',
        eoaSignerAddress: 'solanaEoaSignerAddress',
      },
    ];
    const result = formatAccountWallets(wallets);
    expect(result).toEqual({
      solanaAddress: 'solanaPublicAddress',
      evmAddress: undefined,
      isSolanaEmbedded: true,
      isEvmEmbedded: undefined,
    });
  });

  test('returns EVM address when only EVM wallets are present', () => {
    const wallets = [
      {
        chainType: ChainSymbol.EVM,
        isActive: true,
        isEmbedded: false,
        publicAddress: 'evmPublicAddress',
        eoaSignerAddress: 'evmEoaSignerAddress',
      },
    ];
    const result = formatAccountWallets(wallets);
    expect(result).toEqual({
      solanaAddress: undefined,
      evmAddress: 'evmEoaSignerAddress',
      isSolanaEmbedded: undefined,
      isEvmEmbedded: false,
    });
  });

  test('returns both Solana and EVM addresses when both wallets are present', () => {
    const wallets = [
      {
        chainType: ChainSymbol.Solana,
        isActive: true,
        isEmbedded: true,
        publicAddress: 'solanaPublicAddress',
        eoaSignerAddress: 'solanaEoaSignerAddress',
      },
      {
        chainType: ChainSymbol.EVM,
        isActive: true,
        isEmbedded: false,
        publicAddress: 'evmPublicAddress',
        eoaSignerAddress: 'evmEoaSignerAddress',
      },
    ];
    const result = formatAccountWallets(wallets);
    expect(result).toEqual({
      solanaAddress: 'solanaPublicAddress',
      evmAddress: 'evmEoaSignerAddress',
      isSolanaEmbedded: true,
      isEvmEmbedded: false,
    });
  });

  test('ignores inactive wallets', () => {
    const wallets = [
      {
        chainType: ChainSymbol.Solana,
        isActive: false,
        isEmbedded: true,
        publicAddress: 'solanaPublicAddress',
        eoaSignerAddress: 'solanaEoaSignerAddress',
      },
      {
        chainType: ChainSymbol.EVM,
        isActive: false,
        isEmbedded: false,
        publicAddress: 'evmPublicAddress',
        eoaSignerAddress: 'evmEoaSignerAddress',
      },
    ];
    const result = formatAccountWallets(wallets);
    expect(result).toEqual({
      solanaAddress: undefined,
      evmAddress: undefined,
      isSolanaEmbedded: undefined,
      isEvmEmbedded: undefined,
    });
  });

  test('handles mixed active and inactive wallets', () => {
    const wallets = [
      {
        chainType: ChainSymbol.Solana,
        isActive: false,
        isEmbedded: true,
        publicAddress: 'solanaPublicAddress',
        eoaSignerAddress: 'solanaEoaSignerAddress',
      },
      {
        chainType: ChainSymbol.EVM,
        isActive: true,
        isEmbedded: false,
        publicAddress: 'evmPublicAddress',
        eoaSignerAddress: 'evmEoaSignerAddress',
      },
    ];
    const result = formatAccountWallets(wallets);
    expect(result).toEqual({
      solanaAddress: undefined,
      evmAddress: 'evmEoaSignerAddress',
      isSolanaEmbedded: undefined,
      isEvmEmbedded: false,
    });
  });
});

describe('formatUsdShort', () => {
  test('formats a small number', () => {
    expect(formatUsdShort(123)).toBe('$123');
  });

  test('formats a number in thousands', () => {
    expect(formatUsdShort(1234)).toBe('$1.23K');
  });

  test('formats a number in millions', () => {
    expect(formatUsdShort(1234567)).toBe('$1.23M');
  });

  test('formats a number in billions', () => {
    expect(formatUsdShort(1234567890)).toBe('$1.23B');
  });

  test('formats a negative number', () => {
    expect(formatUsdShort(-1234)).toBe('-$1.23K');
  });

  test('formats zero', () => {
    expect(formatUsdShort(0)).toBe('$0');
  });
});

describe('formatTwitter', () => {
  test('formats a handle that already starts with "@"', () => {
    expect(formatTwitter('@example')).toBe('@example');
  });

  test('formats a handle that does not start with "@"', () => {
    expect(formatTwitter('example')).toBe('@example');
  });

  test('formats an empty string', () => {
    expect(formatTwitter('')).toBe('@');
  });

  test('formats a handle that is just "@"', () => {
    expect(formatTwitter('@')).toBe('@');
  });

  test('formats a handle that has spaces', () => {
    expect(formatTwitter(' example ')).toBe('@ example ');
  });
});

describe('formatUrl', () => {
  test('formats a URL that already starts with "http://"', () => {
    expect(formatUrl('http://example.com')).toBe('example.com');
  });

  test('formats a URL that does not start with "http://" or "https://"', () => {
    expect(formatUrl('example.com')).toBe('example.com');
  });

  test('formats an empty string', () => {
    expect(formatUrl('')).toBe('');
  });

  test('formats a URL that has spaces', () => {
    expect(formatUrl(' example.com ')).toBe(' example.com ');
  });
});

describe('formatCapitalize', () => {
  test('capitalizes a lowercase word', () => {
    expect(formatCapitalize('example')).toBe('Example');
  });

  test('capitalizes an already capitalized word', () => {
    expect(formatCapitalize('Example')).toBe('Example');
  });

  test('capitalizes an all-uppercase word', () => {
    expect(formatCapitalize('EXAMPLE')).toBe('Example');
  });

  test('capitalizes a mixed-case word', () => {
    expect(formatCapitalize('eXample')).toBe('Example');
  });

  test('returns an empty string unchanged', () => {
    expect(formatCapitalize('')).toBe('');
  });

  test('capitalizes a single character', () => {
    expect(formatCapitalize('e')).toBe('E');
  });

  test('capitalizes a string with leading and trailing spaces', () => {
    expect(formatCapitalize(' example ')).toBe(' example ');
  });
});

describe('formatTextList', () => {
  test('returns an empty string for an empty list', () => {
    expect(formatTextList([])).toBe('');
  });

  test('returns the single item for a list with one item', () => {
    expect(formatTextList(['apple'])).toBe('apple');
  });

  test('joins two items with "and"', () => {
    expect(formatTextList(['apple', 'banana'])).toBe('apple and banana');
  });

  test('joins three items with commas and "and"', () => {
    expect(formatTextList(['apple', 'banana', 'cherry'])).toBe(
      'apple, banana, and cherry',
    );
  });

  test('joins more than three items with commas and "and"', () => {
    expect(formatTextList(['apple', 'banana', 'cherry', 'date'])).toBe(
      'apple, banana, cherry, and date',
    );
  });

  test('joins two items with "or"', () => {
    expect(formatTextList(['apple', 'banana'], 'or')).toBe('apple or banana');
  });

  test('joins three items with commas and "or"', () => {
    expect(formatTextList(['apple', 'banana', 'cherry'], 'or')).toBe(
      'apple, banana, or cherry',
    );
  });

  test('joins more than three items with commas and "or"', () => {
    expect(formatTextList(['apple', 'banana', 'cherry', 'date'], 'or')).toBe(
      'apple, banana, cherry, or date',
    );
  });
});

describe('formatTimeShort', () => {
  test('formats a timestamp in the morning', () => {
    const date = new Date('2023-10-10T09:05:00Z');
    const expected = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
    expect(formatTimeShort('2023-10-10T09:05:00Z')).toBe(expected);
  });

  test('formats a timestamp in the afternoon', () => {
    const date = new Date('2023-10-10T15:30:00Z');
    const expected = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
    expect(formatTimeShort('2023-10-10T15:30:00Z')).toBe(expected);
  });

  test('formats a timestamp at noon', () => {
    const date = new Date('2023-10-10T12:00:00Z');
    const expected = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
    expect(formatTimeShort('2023-10-10T12:00:00Z')).toBe(expected);
  });

  test('formats a timestamp at midnight', () => {
    const date = new Date('2023-10-10T00:00:00Z');
    const expected = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
    expect(formatTimeShort('2023-10-10T00:00:00Z')).toBe(expected);
  });

  test('formats a timestamp with single-digit minutes', () => {
    const date = new Date('2023-10-10T09:05:00Z');
    const expected = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
    expect(formatTimeShort('2023-10-10T09:05:00Z')).toBe(expected);
  });
});

describe('formatDateShort', () => {
  test('formats a timestamp for today', () => {
    const today = new Date().toISOString();
    expect(formatDateShort(today)).toBe(
      new Date(today).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    );
  });

  test('formats a timestamp for yesterday', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    expect(formatDateShort(yesterday.toISOString())).toBe('Yesterday');
  });

  test('formats a timestamp for a date in the past (not yesterday)', () => {
    expect(formatDateShort('2023-01-01T00:00:00Z')).toBe('Jan 1, 2023');
  });

  test('formats a timestamp for a date in the future', () => {
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() + 1);
    expect(formatDateShort(futureDate.toISOString())).toBe(
      futureDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    );
  });
});

describe('formatSelectedDate', () => {
  test('formats a valid date', () => {
    const date = new Date('2023-10-10');
    expect(formatSelectedDate(date)).toBe('10/10/2023');
  });

  test('returns an empty string for a null date', () => {
    expect(formatSelectedDate(null)).toBe('');
  });
});

describe('limitDecimals', () => {
  test('limits decimals to the default of 10 places', () => {
    expect(limitDecimals(123.123456789012345)).toBe('123.123456789');
  });

  test('does not change a number with fewer than 10 decimal places', () => {
    expect(limitDecimals(123.12345)).toBe('123.12345');
  });

  test('does not change a number with exactly 10 decimal places', () => {
    expect(limitDecimals(123.123456789)).toBe('123.123456789');
  });

  test('limits decimals for a string representation of a number', () => {
    expect(limitDecimals('123.123456789012345')).toBe('123.123456789');
  });

  test('returns the integer part for a number without decimal places', () => {
    expect(limitDecimals(123)).toBe('123');
  });

  test('removes trailing zeros in the fractional part', () => {
    expect(limitDecimals(123.12345)).toBe('123.12345');
  });

  test('limits decimals to a specified number of places', () => {
    expect(limitDecimals(123.123456789012345, 5)).toBe('123.12345');
  });
});

describe('formatDateToMonthYear', () => {
  test('formats a valid date string', () => {
    expect(formatDateToMonthYear('2023-10-10')).toBe('October 2023');
  });

  test('returns "Invalid Date" for an invalid date string', () => {
    expect(formatDateToMonthYear('invalid-date')).toBe('Invalid Date');
  });
});

describe('formatExperience', () => {
  test('formats a positive experience value', () => {
    expect(formatExperience(1500)).toBe('1.5K XP');
  });

  test('formats zero experience value', () => {
    expect(formatExperience(0)).toBe('0 XP');
  });

  test('formats a negative experience value', () => {
    expect(formatExperience(-1500)).toBe('0 XP');
  });
});

describe('formatAmountValue', () => {
  test('formats a number with more than 6 decimal places', () => {
    expect(formatAmountValue(123.123456789)).toBe('123.123456');
  });

  test('formats a number with fewer than 6 decimal places', () => {
    expect(formatAmountValue(123.12345)).toBe('123.12345');
  });

  test('formats a number with exactly 6 decimal places', () => {
    expect(formatAmountValue(123.123456)).toBe('123.123456');
  });

  test('formats a number without decimal places', () => {
    expect(formatAmountValue(123)).toBe('123');
  });

  test('formats a number with trailing zeros in the fractional part', () => {
    expect(formatAmountValue(123.12345)).toBe('123.12345');
  });

  test('formats a number with showUSD set to true', () => {
    expect(formatAmountValue(123.1234, true)).toBe('$123.12');
  });

  test('formats a number with showUSD set to false', () => {
    expect(formatAmountValue(123.1234, false)).toBe('123.1234');
  });
});

describe('formatChainString', () => {
  test('formats "eip155" to "EVM"', () => {
    expect(formatChainString('eip155')).toBe('EVM');
  });

  test('formats "solana" to "SOL"', () => {
    expect(formatChainString('solana')).toBe('SOL');
  });

  test('returns the chain string for an unknown chain', () => {
    expect(formatChainString('unknown')).toBe('unknown');
  });

  test('returns undefined for undefined input', () => {
    expect(formatChainString(undefined)).toBeUndefined();
  });
});

describe('formatDynamicCredentialsToWallets', () => {
  const validCredential: JwtVerifiedCredential = {
    id: '1',
    chain: 'eip155',
    address: '0x123',
    walletName: 'My Wallet',
    format: JwtVerifiedCredentialFormatEnum.Email,
    signInEnabled: false,
  };

  test('formats valid credentials', () => {
    const credentials = [validCredential];
    const expected = [
      {
        chain: 'EVM',
        additionalAddresses: [],
        address: '0x123',
        id: '1',
        key: 'My Wallet',
        isAuthenticated: true,
      },
    ];
    expect(formatDynamicCredentialsToWallets(credentials)).toEqual(expected);
  });

  test('filters out credentials missing chain', () => {
    const credentials = [{ ...validCredential, chain: undefined }];
    expect(formatDynamicCredentialsToWallets(credentials)).toEqual([]);
  });

  test('filters out credentials missing address', () => {
    const credentials = [{ ...validCredential, address: undefined }];
    expect(formatDynamicCredentialsToWallets(credentials)).toEqual([]);
  });

  test('filters out credentials missing walletName', () => {
    const credentials = [{ ...validCredential, walletName: undefined }];
    expect(formatDynamicCredentialsToWallets(credentials)).toEqual([]);
  });

  test('returns an empty array for an empty array of credentials', () => {
    expect(formatDynamicCredentialsToWallets([])).toEqual([]);
  });

  test('returns an empty array for undefined credentials', () => {
    expect(formatDynamicCredentialsToWallets(undefined)).toEqual(undefined);
  });
});

describe('formatValue', () => {
  test('returns the string value as is', () => {
    expect(formatValue('test')).toBe('test');
  });

  test('formats a number value greater than 0.01', () => {
    expect(formatValue(123.45)).toBe('$123.45');
  });

  test('formats a number value between 0 and 0.01', () => {
    expect(formatValue(0.005)).toBe('<$0.01');
  });

  test('formats a number value equal to 0', () => {
    expect(formatValue(0)).toBe('$0');
  });

  test('formats an array of two equal numbers', () => {
    expect(formatValue([123.45, 123.45])).toBe('$123.45');
  });

  test('formats an array of two different numbers', () => {
    expect(formatValue([123.45, 678.9])).toBe('$123.45 - $678.90');
  });
});
