import { create } from 'zustand';

import { SwapState, SwapStore } from './types';

const INITIAL_STATE: SwapState = {
  solanaTxMode: 'auto',
  currentQuote: null,
  activeQuoteId: undefined,
  routePreview: [],
};

export const useSwapStore = create<SwapStore>()(set => ({
  ...INITIAL_STATE,
  setSolanaTxMode: solanaTxMode => set({ solanaTxMode }),
  clearSolanaTxMode: () => set({ solanaTxMode: INITIAL_STATE.solanaTxMode }),
  setActiveQuoteId: quoteId => set({ activeQuoteId: quoteId }),
  setCurrentQuote: quote => set({ currentQuote: quote }),
  setRoutePreview: routePreview => set({ routePreview }),
  clearSwap: () => set({ ...INITIAL_STATE }),
}));
