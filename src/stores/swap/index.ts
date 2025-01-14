import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { create } from 'zustand';

import { SwapState, SwapStore } from './types';

const INITIAL_STATE: SwapState = {
  solanaTxMode: 'auto',
  currentQuote: null,
  routePreview: [],
};

export const useSwapStore = create<SwapStore>()(
  persist(
    set => ({
      ...INITIAL_STATE,
      setSolanaTxMode: solanaTxMode => set({ solanaTxMode }),
      clearSolanaTxMode: () =>
        set({ solanaTxMode: INITIAL_STATE.solanaTxMode }),
      setActiveQuoteId: quoteId => set({ activeQuoteId: quoteId }),
      setCurrentQuote: quote => set({ currentQuote: quote }),
      setRoutePreview: routePreview => set({ routePreview }),
    }),
    { name: 'swap', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
