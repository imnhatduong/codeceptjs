import { BANNED_USERNAMES } from '@/constants';
import { PublicKey } from '@solana/web3.js';
import { isAddress } from 'viem';

export function validateSolanaAddress(address: string): boolean {
  try {
    new PublicKey(address);
    return true;
  } catch {
    return false;
  }
}

export const validateUsername = (value: string): string | null => {
  if (value.length < 3 || value.length > 20) {
    return 'Username must be 3-20 characters long.';
  }

  if (!/^[\w-]+$/.test(value)) {
    return 'Username contains invalid characters.';
  }

  if (/[_-]{2,}/.test(value)) {
    return 'Username cannot contain consecutive underscores or hyphens.';
  }

  if (BANNED_USERNAMES.includes(value.toLowerCase())) {
    return 'Username is banned.';
  }

  return null;
};
export function validateEthereumAddress(address: string): boolean {
  return isAddress(address, { strict: true });
}
