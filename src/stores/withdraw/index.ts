import { create } from 'zustand';

import { WithdrawState, WithdrawStore } from './types';

const INITIAL_STATE: WithdrawState = {
  solanaTxMode: 'auto',
  currentQuote: null,
  routePreview: [],
};

export const useWithdrawStore = create<WithdrawStore>(set => ({
  ...INITIAL_STATE,
  setSolanaTxMode: solanaTxMode => set({ solanaTxMode }),
  clearSolanaTxMode: () => set({ solanaTxMode: INITIAL_STATE.solanaTxMode }),
  setActiveQuoteId: quoteId => set({ activeQuoteId: quoteId }),
  setCurrentQuote: quote => set({ currentQuote: quote }),
  setRoutePreview: routePreview => set({ routePreview }),
  setWithdrawTransaction: transaction =>
    set({ withdrawTransaction: transaction }),
}));
