import { SolanaTxMode } from '@defi-app/sdk';

export const MIN_SLIPPAGE = 0.001; // 0.1%
export const MAX_SLIPPAGE = 0.1; // 10%

export const SWAP_MODES: { value: SolanaTxMode; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'jito', label: 'Jito' },
  { value: 'classic', label: 'Classic' },
];

export const MINIMUM_SWAP_AMOUNT_USD = 5;
