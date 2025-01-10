export interface SwapProvider {
  name: string;
  feeUsd: string;
}

export interface SwapDetails {
  sourceAssetId: string;
  sourceAmount: string;
  sourceAmountUsd: number;
  destinationAssetId: string;
  destinationAmountBeforeFee: string;
  destinationAmountBeforeFeeUsd: number;
  destinationAmountMinBeforeFee: string;
  destinationAmountMinBeforeFeeUsd: number;
  feeInSourceToken: string;
  feeInDestinationToken: string;
  feeInUsd: number;
  providerFeeUsd: number;
  destinationAmountAfterFee: string;
  destinationAmountAfterFeeUsd: number;
  destinationAmountMinAfterFee: string;
  totalExecutionDuration: number;
  timestamp: number;
  validUntil: number;
  status: string;
  sourceChainIds: number[];
  destinationChainIds: number[];
  executionChainIds: number[];
  providers: SwapProvider[];
  swapPoints: number;
  id: string;
}

export interface CreateSwapPayload {
  evmAddress: string;
  solanaAddress: string;
  fromToken: string;
  toToken: string;
  amount: string;
  slippage: number;
}

export interface CreateSwapResponse {
  best: SwapDetails | null;
  fastest: SwapDetails | null;
  cheapest: SwapDetails | null;
}
