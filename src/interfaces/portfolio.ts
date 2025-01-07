export enum AssetDataProvider {
  COINGECKO = 'COINGECKO',
  CODEX = 'CODEX',
}

export type PortfolioAsset = {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  price: number;
  currency: string;
  usd_24h_change: number;
  amount: string;
  data_provider: AssetDataProvider;
  usd_amount: number;
  pnl?: {
    totalPnlPercentage: number;
    totalPnlUsd: number;
  };
};

export type PortfolioAssetDetails = PortfolioAsset & {
  chain_id: string;
  contract_address: string;
  decimals: number;
  raw_amount: string;
};

export type PortfolioDetails = PortfolioAssetDetails[];

export type HistoricUsdValue = {
  timestamp: number;
  usd_value: number;
};

export type PortfolioValueChange = {
  historic_value_change: HistoricUsdValue[];
  usd_24h_change: number;
  percent_24h_change: number;
};

export type Portfolio = {
  assets: PortfolioAsset[];
};
