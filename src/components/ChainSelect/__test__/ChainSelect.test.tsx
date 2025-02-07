import { render, screen, fireEvent, act } from 'test-utils';
import { ChainSelect } from '..';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

jest.mock('@solana/web3.js', () => {
  return {
    PublicKey: jest.fn().mockImplementation(address => {
      if (address === 'validSolanaAddress') {
        return {};
      } else {
        throw new Error('Invalid address');
      }
    }),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: jest.fn(),
  };
});

describe('ChainSelect', () => {
  const mockOnSelectedChain = jest.fn();

  const defaultProps = {
    selectedChainId: 1,
    showTriggerIconOnly: false,
    canSelectAll: true,
    supportedChains: [1, 2, 3],
    onSelectedChain: mockOnSelectedChain,
  };

  beforeEach(() => {
    (useSafeAreaInsets as jest.Mock).mockReturnValue({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    });
  });

  it('snapshot', () => {
    const { toJSON } = render(<ChainSelect {...defaultProps} />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('renders button correctly based on showTriggerIconOnly prop', () => {
    render(<ChainSelect {...defaultProps} showTriggerIconOnly={false} />);
    expect(screen.getByTestId('trigger-icon-button')).toBeTruthy();
  });

  it('calls onSelectedChain with correct chainId when an option is clicked', async () => {
    render(<ChainSelect {...defaultProps} />);

    await act(async () => {
      fireEvent.press(screen.getByTestId('select-network-button'));
    });

    await act(async () => {
      fireEvent.press(screen.getByTestId('chain-1-option'));
    });

    expect(mockOnSelectedChain).toHaveBeenCalledWith(1);
  });

  it('opens sheet when button is clicked', async () => {
    render(<ChainSelect {...defaultProps} />);

    await act(async () => {
      fireEvent.press(screen.getByTestId('select-network-button'));
    });

    await act(async () => {
      expect(screen.getByTestId('select-network-sheet')).toBeTruthy();
    });
  });
});
