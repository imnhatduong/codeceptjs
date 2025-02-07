import { render, screen } from 'test-utils';
import { TransactionDayGroup } from '..';
import { TRANSACTIONS_MOCK } from '@/mocks/transactions';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

describe('TransactionDayGroup', () => {
  const mockTransactions = TRANSACTIONS_MOCK;

  const defaultProps = {
    date: '2025-01-07T07:57:56.867Z',
    transactions: mockTransactions,
    onPressItem: jest.fn(),
  };

  it('renders date correctly', () => {
    render(<TransactionDayGroup {...defaultProps} />);
    expect(screen.getByText('Jan 7, 2025')).toBeTruthy();
  });
});
