import { AssetAddress } from './assets';

export interface CreateSwapPayload {
  evmAddress: string;
  solanaAddress: string;
  fromToken: string;
  toToken: string;
  amount: string;
  slippage?: number;
}

export interface Step {
  stepId: string;
  tool: string;
  action: string;
  sourceAsset: AssetAddress;
  destinationAsset: AssetAddress;
  chainId: string;
  status: string;
}

export interface RouteDetail {
  routeId: string;
  routeType: string;
  sourceChainId: string;
  sourceAsset: AssetAddress;
  sourceAddress: string;
  destinationChainId: string;
  destinationAsset: AssetAddress;
  destinationAddress: string;
  status: string;
  steps: Step[];
}
