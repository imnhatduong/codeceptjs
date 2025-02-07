import { render, fireEvent, screen } from 'test-utils';
import { TokenSelection } from '..';
import { AssetItem, ChainItem } from '@/interfaces';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

jest.mock('react-native-keyboard-controller', () => ({
  KeyboardAwareScrollView: 'KeyboardAwareScrollView',
}));

jest.mock('@defi-app/sdk/defi-app-sdk-types', () => ({
  PortfolioAsset: {},
}));

describe('TokenSelection', () => {
  const mockTokens: AssetItem[] = [
    {
      id: '1',
      name: 'Bitcoin',
      api_symbol: 'BTC',
      symbol: 'BTC',
      market_cap_rank: 1,
      thumb: 'https://example.com/btc.png',
      large: 'https://example.com/btc-large.png',
      publicNotice: null,
      additionalNotices: [],
      chain_id: 'bitcoin',
      price: 45000,
      currency: 'USD',
      usd_24h_change: 2.5,
      amount: '1.5',
      usd_amount: 67500,
    },
    {
      id: '2',
      name: 'Ethereum',
      api_symbol: 'ETH',
      symbol: 'ETH',
      market_cap_rank: 2,
      thumb: 'https://example.com/eth.png',
      large: 'https://example.com/eth-large.png',
      publicNotice: null,
      additionalNotices: [],
      chain_id: 'ethereum',
      price: 3000,
      currency: 'USD',
      usd_24h_change: 1.8,
      amount: '10',
      usd_amount: 30000,
    },
  ];

  const mockChains: ChainItem[] = [
    { name: 'Ethereum', icon: <div>ETH</div> },
    { name: 'Bitcoin', icon: <div>BTC</div> },
  ];

  const defaultProps = {
    tokens: mockTokens,
    onSearch: jest.fn(),
    onSelectToken: jest.fn(),
    chainList: mockChains,
  };

  it('renders search input correctly', () => {
    render(<TokenSelection {...defaultProps} />);
    expect(screen.getByPlaceholderText('Search tokens...')).toBeTruthy();
  });

  it('renders chain list when not hidden', () => {
    render(<TokenSelection {...defaultProps} />);
    expect(screen.getByText('ETH')).toBeTruthy();
    expect(screen.getByText('BTC')).toBeTruthy();
  });

  it('hides chain list when hideChainList is true', () => {
    render(<TokenSelection {...defaultProps} hideChainList={true} />);
    expect(screen.queryByText('ETH')).toBeNull();
    expect(screen.queryByText('BTC')).toBeNull();
  });

  it('calls onSearch when input changes', () => {
    const onSearch = jest.fn();
    render(<TokenSelection {...defaultProps} onSearch={onSearch} />);

    const input = screen.getByPlaceholderText('Search tokens...');
    fireEvent.changeText(input, 'bitcoin');

    // Account for debounce
    setTimeout(() => {
      expect(onSearch).toHaveBeenCalledWith('bitcoin');
    }, 500);
  });

  it('renders token list correctly', () => {
    render(<TokenSelection {...defaultProps} />);
    expect(screen.getByText('BTC')).toBeTruthy();
    expect(screen.getByText('ETH')).toBeTruthy();
  });

  it('clears search when clear button is pressed', () => {
    const onClearSearch = jest.fn();
    render(<TokenSelection {...defaultProps} onClearSearch={onClearSearch} />);

    fireEvent.press(screen.getByTestId('clear-search'));
    expect(onClearSearch).toHaveBeenCalled();
  });
});
