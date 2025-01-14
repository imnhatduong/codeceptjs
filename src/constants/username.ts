export const USERNAME_RULES = [
  '3-20 characters',
  'Only letters, numbers, and spaces',
  'No special characters, except (_) and (-)',
];

export const SYSTEM_RESERVED_USERNAMES = [
  'admin',
  'root',
  'system',
  'null',
  'undefined',
  'support',
  'test',
  'administrator',
];

export const PROTOCOL_RESERVED_USERNAMES = [
  'bitcoin',
  'ethereum',
  'blockchain',
  'crypto',
  'defi',
  'dapp',
  'arbitrum',
  'solana',
  'base',
  'coinbase',
];

export const BANNED_USERNAMES = [
  ...SYSTEM_RESERVED_USERNAMES,
  ...PROTOCOL_RESERVED_USERNAMES,
];
