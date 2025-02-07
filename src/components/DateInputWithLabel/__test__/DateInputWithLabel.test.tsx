import { render, screen } from 'test-utils';
import { DateInputWithLabel } from '..';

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

describe('DateInputWithLabel', () => {
  const defaultProps = {
    label: 'Birth Date',
    placeholder: 'Select date',
    selectedDate: null,
    onDateChange: jest.fn(),
  };

  it('renders label and placeholder when no date selected', () => {
    render(<DateInputWithLabel {...defaultProps} />);
    expect(screen.getByText('Birth Date')).toBeTruthy();
    expect(screen.getByText('Select date')).toBeTruthy();
  });

  it('renders formatted date when date is selected', () => {
    render(
      <DateInputWithLabel
        {...defaultProps}
        selectedDate={new Date('2024-01-15')}
      />,
    );
    expect(screen.getByText('01/15/2024')).toBeTruthy();
  });
});
