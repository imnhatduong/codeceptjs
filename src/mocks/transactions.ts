import { Transaction } from '@/interfaces';

const ASSET_IMAGE_MOCK = require('@/assets/images/bitcoin-token.png');

export const TRANSACTIONS_MOCK: Transaction[] = [
  {
    id: '1',
    type: 'SWAP',
    date: '2025-01-07T07:57:56.867Z',
    sourceAsset: {
      id: 'ethereum',
      symbol: 'ETH',
      image: ASSET_IMAGE_MOCK,
      amount: 0.001363928988401147,
      usdValue: 5.0022,
    },
    destinationAsset: {
      id: 'griffain',
      symbol: 'GRIFFAIN',
      image: ASSET_IMAGE_MOCK,
      amount: 6.950467,
      usdValue: 31111111.42755748960951,
    },
    feeInUsd: 0.6486762962715076,
    feeInDestinationAsset: 1.315398,
    sourceEvmAddress: '0xe01882a4471A0F04364DfC6b7FAC9bcD7868bDF2',
    sourceSolanaAddress: '3R6G2u1PqEAQzK4avZ4bp8z4hTsENfNYBbvnq2JFYVWg',
    destinationAddress: null,
    feeInSourceAsset: 0.000176944685137302,
    status: 'FAILED',
    txs: [
      {
        txHash:
          '0xf567dccf7df21c654e55199aa6370a336b6692475d6a86eadce544f40b2d3c74',
        chainId: '42161',
      },
    ],
    points: 0,
  },
  {
    id: '2',
    type: 'SWAP',
    date: '2025-01-06T09:07:12.342Z',
    sourceAsset: {
      id: 'ethereum',
      symbol: 'ETH',
      image: ASSET_IMAGE_MOCK,
      amount: 0.001373,
      usdValue: 5.004934342361879,
    },
    destinationAsset: {
      id: 'virtual-protocol',
      symbol: 'VIRTUAL',
      image: ASSET_IMAGE_MOCK,
      amount: 0.17551138550183404,
      usdValue: 0.7265486097983274,
    },
    feeInUsd: 0.11780217960527,
    feeInDestinationAsset: 0.0284573165220093,
    sourceEvmAddress: '0xe01882a4471A0F04364DfC6b7FAC9bcD7868bDF2',
    sourceSolanaAddress: '3R6G2u1PqEAQzK4avZ4bp8z4hTsENfNYBbvnq2JFYVWg',
    destinationAddress: null,
    feeInSourceAsset: 0.000032316586299453,
    status: 'COMPLETED',
    txs: [
      {
        txHash:
          '0xca1e4f52d6f3e73b964fdd3cc51c0e0b9d43f07dadd54145f0e78e251393223f',
        chainId: '42161',
      },
    ],
    points: 0,
  },
  {
    id: '3',
    type: 'DEPOSIT',
    date: '2025-01-06T09:04:30.000Z',
    sourceAsset: {
      id: 'ethereum',
      symbol: 'ETH',
      image: ASSET_IMAGE_MOCK,
      amount: 0.00274,
      usdValue: 9.96224268953514,
    },
    destinationAsset: {
      id: 'ethereum',
      symbol: 'ETH',
      image: ASSET_IMAGE_MOCK,
      amount: 0.00274,
      usdValue: 9.96224268953514,
    },
    sourceEvmAddress: '0xd91bf61464c55f5793728316f3d10666a5758452',
    sourceSolanaAddress: '',
    destinationAddress: '0xe01882a4471A0F04364DfC6b7FAC9bcD7868bDF2',
    feeInSourceAsset: 0,
    destinationChainId: '42161',
    status: 'COMPLETED',
    txs: [
      {
        txHash:
          '0x40d11c393f7f06e89f6f0530666462655ac4bfd69284652f8705485af5684dc5',
        chainId: '42161',
      },
    ],
    points: 0,
    feeInUsd: 0,
    feeInDestinationAsset: 0,
  },
];
