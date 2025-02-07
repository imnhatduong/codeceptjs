import { render, screen } from 'test-utils';
import { TransactionItem } from '..';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

describe('TransactionItem', () => {
  const mockProps = {
    type: 'DEPOSIT',
    date: '2024-01-15T10:00:00Z',
    status: 'COMPLETED',
    sourceAsset: {
      id: 'ethereum',
      symbol: 'ETH',
      image: '',
      amount: 0.001363928988401147,
      usdValue: 5.0022,
    },
    destinationAsset: {
      id: 'griffain',
      symbol: 'GRIFFAIN',
      image: '',
      amount: 6.950467,
      usdValue: 31111111.42755748960951,
    },
    onPress: jest.fn(),
  };

  it('renders deposit transaction correctly', () => {
    render(<TransactionItem {...mockProps} />);
    expect(screen.getByText('Deposit')).toBeTruthy();
  });

  it('renders transfer transaction correctly', () => {
    render(<TransactionItem {...mockProps} type="TRANSFER" />);
    expect(screen.getByText('Withdraw')).toBeTruthy();
  });
});
