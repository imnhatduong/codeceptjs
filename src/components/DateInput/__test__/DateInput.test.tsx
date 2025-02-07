import { render, screen } from 'test-utils';
import { DateInput } from '..';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

jest.mock('react-native-date-picker', () => ({
  __esModule: true,
  default: function MockDatePicker({}) {
    return null;
  },
}));

describe('DateInput', () => {
  const defaultProps = {
    placeholder: 'Select date',
    selectedDate: null,
    onDateChange: jest.fn(),
  };

  it('renders placeholder when no date selected', () => {
    render(<DateInput {...defaultProps} />);
    expect(screen.getByText('Select date')).toBeTruthy();
  });

  it('renders formatted date when date is selected', () => {
    render(
      <DateInput {...defaultProps} selectedDate={new Date('2024-01-15')} />,
    );
    expect(screen.getByText('01/15/2024')).toBeTruthy();
  });
});
