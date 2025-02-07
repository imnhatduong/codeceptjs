import { render, fireEvent, screen } from 'test-utils';
import { DateRangePicker } from '..';
import { FILTER_TIME, TRANSACTION_FILTER_TIME } from '@/constants';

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

describe('DateRangePicker', () => {
  const defaultProps = {
    duration: FILTER_TIME.ALL_TIME,
    onSetDuration: jest.fn(),
    onSetDateRange: jest.fn(),
  };

  it('renders calendar button correctly', () => {
    render(<DateRangePicker {...defaultProps} />);
    expect(screen.getByTestId('calendar-button')).toBeTruthy();
  });

  it('opens filter sheet when calendar button is pressed', () => {
    render(<DateRangePicker {...defaultProps} />);
    fireEvent.press(screen.getByTestId('calendar-button'));
    expect(screen.getByTestId('filter-sheet')).toBeTruthy();
  });

  it('calls onSetDuration when filter option is selected', () => {
    const onSetDuration = jest.fn();
    render(<DateRangePicker {...defaultProps} onSetDuration={onSetDuration} />);
    fireEvent.press(screen.getByTestId('calendar-button'));
    fireEvent.press(screen.getAllByTestId('filter-sheet-item')[0]);
    expect(onSetDuration).toHaveBeenCalledWith(
      Object.values(TRANSACTION_FILTER_TIME)[0].value,
    );
  });
});
