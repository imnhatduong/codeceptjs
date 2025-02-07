import { fireEvent, render, screen } from 'test-utils';
import { WithDrawAmount } from '..';
import { useController } from 'react-hook-form';
import { MOCK_PORTFOLIO_ASSET_DETAILS } from '@/mocks/portfolio';
import { PortfolioAsset } from '@defi-app/sdk';

// Mock required dependencies
jest.mock('react-hook-form', () => ({
  useController: jest.fn(),
}));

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

describe('WithDrawAmount', () => {
  const mockAsset = MOCK_PORTFOLIO_ASSET_DETAILS as unknown as PortfolioAsset[];

  const defaultProps = {
    selectedToken: 'ethereum',
    options: mockAsset,
    control: {} as any,
    name: 'amount',
    usdPrice: 2000,
    onAmountChange: jest.fn(),
    onAssetTokenChange: jest.fn(),
  };

  beforeEach(() => {
    (useController as jest.Mock).mockReturnValue({
      field: {
        onChange: jest.fn(),
        onBlur: jest.fn(),
      },
      fieldState: { error: null },
    });
  });

  it('renders amount input correctly', () => {
    render(<WithDrawAmount {...defaultProps} />);
    expect(screen.getByText('Amount')).toBeTruthy();
  });

  it('opens token selection sheet', () => {
    render(<WithDrawAmount {...defaultProps} />);
    fireEvent.press(screen.getByTestId('select-token-button'));
    expect(screen.getByTestId('sheet-overlay')).toBeTruthy();
  });

  it('handle token selection', () => {
    const onSelect = jest.fn();
    render(<WithDrawAmount {...defaultProps} onAssetTokenChange={onSelect} />);
    fireEvent.press(screen.getByTestId('select-token-button'));
    fireEvent.press(screen.getAllByTestId('select-token-option')[0]);
    expect(onSelect).toHaveBeenCalledWith(MOCK_PORTFOLIO_ASSET_DETAILS[0]);
  });

  it('validates minimum withdrawal amount', () => {
    (useController as jest.Mock).mockReturnValue({
      field: {
        onChange: jest.fn(),
        onBlur: jest.fn(),
      },
      fieldState: {
        error: { message: 'Minimum amount to withdraw is $10' },
      },
    });

    render(<WithDrawAmount {...defaultProps} />);
    expect(screen.getByText('Minimum amount to withdraw is $10')).toBeTruthy();
  });
});
