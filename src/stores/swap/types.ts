import { SolanaTxMode } from '@defi-app/sdk';

export type SwapState = {
  solanaTxMode: SolanaTxMode;
};

export type SwapStore = SwapState & {
  setSolanaTxMode: (solanaTxMode: SolanaTxMode) => void;
  clearSolanaTxMode: () => void;
};
