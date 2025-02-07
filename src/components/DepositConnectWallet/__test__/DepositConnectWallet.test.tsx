import { render, screen } from 'test-utils';
import { DepositConnectWallet } from '..';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  }),
}));

describe('DepositConnectWallet', () => {
  const mockAsset = {
    marketData: {
      marketCapUsd: 1000000,
      totalVolumeUsd: 500000,
      circulatingSupply: 1000000,
      allTimeHighUsd: 2000,
      currentPriceUsd: 1500,
      priceChange24h: 5,
      priceSparkLineWeek: {
        price: [1400, 1450, 1500],
      },
    },
    symbol: 'ETH',
    links: {
      twitter: 'ethereum',
      website: ['https://ethereum.org'],
    },
    image: {
      small: 'eth-small.png',
      thumb: 'eth-thumb.png',
    },
    name: 'Ethereum',
    id: 'ethereum',
    addresses: [
      {
        id: '1',
        asset_to_chain_id: 'eth-1',
        address: '0x123',
        chainId: '1',
        debankChain: 'eth',
        coingeckoId: 'ethereum',
        symbol: 'ETH',
        image: 'eth.png',
        decimals: 18,
        name: 'Ethereum',
        dataProvider: 'coingecko',
        internalCoingeckoId: 'ethereum',
        amount: 1.5,
      },
    ],
  };

  const defaultProps = {
    asset: mockAsset,
    onConnectWallet: jest.fn(),
  };

  it('renders ConnectWallet component', () => {
    render(<DepositConnectWallet {...defaultProps} />);
    expect(screen.getByTestId('connect-wallet')).toBeTruthy();
  });

  it('renders OR divider', () => {
    render(<DepositConnectWallet {...defaultProps} />);
    expect(screen.getByText('OR')).toBeTruthy();
  });

  it('renders DepositQR component with correct props', () => {
    render(<DepositConnectWallet {...defaultProps} />);
    expect(screen.getByTestId('deposit-qr')).toBeTruthy();
  });
});
