import { render, fireEvent, screen } from 'test-utils';
import { DepositTransfer } from '..';
import { ASSET_DETAIL_MOCK, ASSET_MOCK } from '@/mocks/assets';
import { truncateCode } from '@/utils';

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

describe('DepositTransfer', () => {
  const defaultProps = {
    onUnlink: jest.fn(),
    onSubmit: jest.fn(),
  };

  it('renders wallet address correctly', () => {
    render(<DepositTransfer {...defaultProps} />);
    expect(
      screen.getByText(truncateCode(ASSET_DETAIL_MOCK.addresses[0].address)),
    ).toBeTruthy();
  });

  it('opens token selection sheet when token button is pressed', () => {
    render(<DepositTransfer {...defaultProps} />);
    fireEvent.press(screen.getByTestId('select-token-button'));
    expect(screen.getByText('Select Token')).toBeTruthy();
  });

  it('calls onUnlink when unlink button is pressed', () => {
    const onUnlink = jest.fn();
    render(<DepositTransfer {...defaultProps} onUnlink={onUnlink} />);
    fireEvent.press(screen.getByTestId('unlink-button'));
    expect(onUnlink).toHaveBeenCalled();
  });

  it('updates selected token when token is chosen', () => {
    render(<DepositTransfer {...defaultProps} />);
    fireEvent.press(screen.getByTestId('select-token-button'));
    fireEvent.press(screen.getByText(ASSET_MOCK[1].name));
    expect(screen.getByText(ASSET_MOCK[1].symbol)).toBeTruthy();
  });

  it('calls onSubmit when deposit button is pressed', () => {
    const onSubmit = jest.fn();
    render(<DepositTransfer {...defaultProps} onSubmit={onSubmit} />);
    fireEvent.press(screen.getByText(`Deposit ${ASSET_MOCK[0].symbol}`));
    expect(onSubmit).toHaveBeenCalled();
  });
});
