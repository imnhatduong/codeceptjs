import { formatNumberShort } from '../formatting';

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
