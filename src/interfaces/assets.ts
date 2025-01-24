export interface AssetItem {
  id: string;
  name: string;
  api_symbol: string;
  symbol: string;
  market_cap_rank: number;
  thumb: string | undefined;
  large: string | undefined;
  publicNotice: string | null;
  additionalNotices: string[];
  chain_id?: string;
  price?: number;
  currency?: string;
  usd_24h_change?: number;
  amount?: string;
  usd_amount?: number;
}

export interface AssetMarketData {
  marketCapUsd: number;
  totalVolumeUsd: number;
  circulatingSupply: number;
  allTimeHighUsd: number;
  currentPriceUsd: number;
  priceChange24h: number;
  priceSparkLineWeek: {
    price: number[];
  };
}

export interface AssetLink {
  twitter: string;
  website: string[];
}

export interface Image {
  small: string;
  thumb: string;
}

export interface AssetAddress {
  id: string;
  asset_to_chain_id: string;
  address: string;
  chainId: string;
  debankChain: string;
  coingeckoId: string;
  symbol: string;
  image: string;
  decimals: number;
  name: string;
  dataProvider: string;
  internalCoingeckoId: string;
  amount: number;
}

export interface AssetDetail {
  marketData: AssetMarketData;
  symbol: string;
  links: AssetLink;
  image: Image;
  name: string;
  id: string;
  addresses: AssetAddress[];
}
