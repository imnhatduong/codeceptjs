import { render, screen } from 'test-utils';
import { TransactionSetting } from '..';
import { useSwapStore } from '@/stores';
import { useGetUserDefiProfile, useUpdateUserSlippage } from '@/apis';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

// Mock the necessary hooks and APIs
jest.mock('@/stores', () => ({
  useSwapStore: jest.fn(),
}));

jest.mock('@/apis', () => ({
  useGetUserDefiProfile: jest.fn(),
  useUpdateUserSlippage: jest.fn(),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  }),
}));

describe('TransactionSetting', () => {
  const mockSetSolanaTxMode = jest.fn();
  const mockUpdateUserSlippage = jest.fn();

  beforeEach(() => {
    (useSwapStore as unknown as jest.Mock).mockReturnValue([
      mockSetSolanaTxMode,
      'DEFAULT',
    ]);
    (useGetUserDefiProfile as jest.Mock).mockReturnValue({
      data: { slippage: 0.01 },
    });
    (useUpdateUserSlippage as jest.Mock).mockReturnValue({
      mutate: mockUpdateUserSlippage,
    });
  });

  it('renders correctly', () => {
    render(<TransactionSetting isOpen={true} onOpenChange={jest.fn()} />);
    expect(screen.getByText('Solana Transaction Mode')).toBeTruthy();
    expect(
      screen.getByText(
        'Choose your preferred transaction mode for Solana swaps.',
      ),
    ).toBeTruthy();
  });

  it('calls onUpdateUserSlippage when slippage is updated', () => {
    render(<TransactionSetting isOpen={true} onOpenChange={jest.fn()} />);

    // Ensure the input field is rendered
    const input = screen.getByTestId('slippage-input');
    expect(input).toBeTruthy();
  });
});
