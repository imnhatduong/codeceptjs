import { render, fireEvent, screen } from 'test-utils';
import { WalletsSelect } from '..';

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

describe('WalletsSelect', () => {
  const mockOptions = [
    {
      icon: <div>Icon1</div>,
      value: '0x1234567890abcdef',
    },
    {
      icon: <div>Icon2</div>,
      value: '0xabcdef1234567890',
    },
  ];

  const defaultProps = {
    options: mockOptions,
    onSelect: jest.fn(),
  };

  it('renders default state correctly', () => {
    render(<WalletsSelect {...defaultProps} />);
    expect(screen.getByText('Connect a wallet')).toBeTruthy();
  });

  it('renders selected wallet address', () => {
    render(<WalletsSelect {...defaultProps} defaultValue={mockOptions[0]} />);
    expect(screen.getByText('0x1234...cdef')).toBeTruthy();
  });

  it('opens sheet when clicked', () => {
    render(<WalletsSelect {...defaultProps} />);
    fireEvent.press(screen.getByTestId('wallet-select'));
    expect(screen.getAllByTestId('sheet-option')[0]).toBeTruthy();
  });

  it('calls onSelect with correct value when option is selected', () => {
    const onSelect = jest.fn();
    render(<WalletsSelect {...defaultProps} onSelect={onSelect} />);
    fireEvent.press(screen.getByTestId('wallet-select'));
    fireEvent.press(screen.getAllByTestId('sheet-option')[0]);
    expect(onSelect).toHaveBeenCalledWith('0x1234567890abcdef');
  });
});
