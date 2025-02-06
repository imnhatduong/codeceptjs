import {
  validateSolanaAddress,
  validateUsername,
  validateEthereumAddress,
} from '../validations';
import { BANNED_USERNAMES } from '@/constants';

jest.mock('@solana/web3.js', () => {
  return {
    PublicKey: jest.fn().mockImplementation(address => {
      if (address === 'validSolanaAddress') {
        return {};
      } else {
        throw new Error('Invalid address');
      }
    }),
  };
});

jest.mock('viem', () => {
  return {
    isAddress: jest.fn(address => {
      const isValid = address.length === 42;

      return isValid;
    }),
  };
});

describe('validateSolanaAddress', () => {
  it('should return true for a valid Solana address', () => {
    const validAddress = 'validSolanaAddress';
    expect(validateSolanaAddress(validAddress)).toBe(true);
  });

  it('should return false for an invalid Solana address', () => {
    const invalidAddress = 'invalidAddress';
    expect(validateSolanaAddress(invalidAddress)).toBe(false);
  });
});

describe('validateUsername', () => {
  it('should return an error message for a username that is too short', () => {
    expect(validateUsername('ab')).toBe(
      'Username must be 3-20 characters long.',
    );
  });

  it('should return an error message for a username that is too long', () => {
    expect(validateUsername('a'.repeat(21))).toBe(
      'Username must be 3-20 characters long.',
    );
  });

  it('should return an error message for a username with invalid characters', () => {
    expect(validateUsername('invalid!username')).toBe(
      'Username contains invalid characters.',
    );
  });

  it('should return an error message for a username with consecutive underscores or hyphens', () => {
    expect(validateUsername('invalid__username')).toBe(
      'Username cannot contain consecutive underscores or hyphens.',
    );
    expect(validateUsername('invalid--username')).toBe(
      'Username cannot contain consecutive underscores or hyphens.',
    );
  });

  it('should return an error message for a banned username', () => {
    BANNED_USERNAMES.push('bannedusername');
    expect(validateUsername('bannedusername')).toBe('Username is banned.');
  });

  it('should return null for a valid username', () => {
    expect(validateUsername('valid-username')).toBeNull();
  });
});

describe('validateEthereumAddress', () => {
  it('should return true for a valid Ethereum address', () => {
    const validAddress = '0x742d35Cc6634C0532925a3b844Bc454e4438f44e';
    console.log('0x742d35Cc6634C0532925a3b844Bc454e4438f44e'.length);
    expect(validateEthereumAddress(validAddress)).toBe(true);
  });

  it('should return false for an invalid Ethereum address', () => {
    const invalidAddress = 'invalidAddress';
    expect(validateEthereumAddress(invalidAddress)).toBe(false);
  });
});
