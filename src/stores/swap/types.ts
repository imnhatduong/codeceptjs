import { ExtendedCompletedRoute, Quote, SolanaTxMode } from '@defi-app/sdk';

export type SwapState = {
  solanaTxMode: SolanaTxMode;
  activeQuoteId?: string;
  currentQuote: Quote | null;
  routePreview: ExtendedCompletedRoute[];
};

export type SwapStore = SwapState & {
  setSolanaTxMode: (solanaTxMode: SolanaTxMode) => void;
  clearSolanaTxMode: () => void;
  setActiveQuoteId: (quoteId: string) => void;
  setCurrentQuote: (quote: Quote | null) => void;
  setRoutePreview: (routePreview: ExtendedCompletedRoute[]) => void;
  clearSwap: () => void;
};
