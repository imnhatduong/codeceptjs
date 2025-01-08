export type TransactionType = 'DEPOSIT' | 'SWAP' | 'WITHDRAW';

export type TransactionAsset = {
  id: string;
  symbol: string;
  image: string | undefined;
  amount: number;
  usdValue?: number;
};

export type TransactionTx = {
  txHash: string;
  chainId: string;
};

export type Transaction = {
  id: string;
  type: TransactionType;
  date: string;
  sourceAsset: TransactionAsset;
  destinationAsset: TransactionAsset;
  sourceEvmAddress: string;
  sourceSolanaAddress: string;
  destinationAddress: string | null;
  feeInDestinationAsset: number;
  feeInSourceAsset: number;
  feeInUsd: number;
  destinationChainId?: string;
  status: string;
  txs: TransactionTx[];
  points: number;
};
