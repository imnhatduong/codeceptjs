import { ExtendedCompletedRoute, Quote, SolanaTxMode } from '@defi-app/sdk';

export type WithdrawState = {
  solanaTxMode: SolanaTxMode;
  activeQuoteId?: string;
  currentQuote: Quote | null;
  routePreview: ExtendedCompletedRoute[];
  withdrawTransaction?: {
    amount: string;
    token: string;
    thumb?: string;
    toAddress: string;
  };
};

export type WithdrawStore = WithdrawState & {
  setSolanaTxMode: (solanaTxMode: SolanaTxMode) => void;
  clearSolanaTxMode: () => void;
  setActiveQuoteId: (quoteId: string) => void;
  setCurrentQuote: (quote: Quote | null) => void;
  setRoutePreview: (routePreview: ExtendedCompletedRoute[]) => void;
  setWithdrawTransaction: (
    transaction: WithdrawState['withdrawTransaction'],
  ) => void;
};
