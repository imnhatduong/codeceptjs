import { CompletedActionAsset, ExtendedCompletedStep } from '@defi-app/sdk';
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

export type StepNode = ExtendedCompletedStep & {
  nodeType: 'step';
  routeId: number | string;
  routeStepIndex: number;
  chainId: string;
  children: NodeType[];
  amount?: number;
};

export type TerminalNode = {
  nodeType: 'terminal';
  amount: string;
  chainId: string;
  children: NodeType[];
  tokenSymbol: string | undefined;
  token: CompletedActionAsset | undefined;
  tokenAddress: string | undefined;
  isFeeTerminal: boolean;
};

export type NodeType =
  | StepNode
  | {
      nodeType: 'root';
      amount: string;
      chainId: string;
      tokenSymbol: string | undefined;
      token: CompletedActionAsset | undefined;
      children: NodeType[];
    }
  | TerminalNode;
