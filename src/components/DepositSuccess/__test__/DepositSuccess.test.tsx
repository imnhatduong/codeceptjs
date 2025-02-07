import { render, fireEvent, screen } from 'test-utils';
import { DepositSuccess } from '..';
import { Text } from '../../Text';

describe('DepositSuccess', () => {
  const defaultProps = {
    confirmText: 'Continue',
    description: <Text>Transaction completed successfully</Text>,
    onConfirm: jest.fn(),
  };

  it('renders default title', () => {
    render(<DepositSuccess {...defaultProps} />);
    expect(screen.getByText('Deposit successful')).toBeTruthy();
  });

  it('renders custom title when provided', () => {
    render(<DepositSuccess {...defaultProps} title="Custom Success" />);
    expect(screen.getByText('Custom Success')).toBeTruthy();
  });

  it('renders description', () => {
    render(<DepositSuccess {...defaultProps} />);
    expect(screen.getByText('Transaction completed successfully')).toBeTruthy();
  });

  it('calls onConfirm when button is pressed', () => {
    const onConfirm = jest.fn();
    render(<DepositSuccess {...defaultProps} onConfirm={onConfirm} />);

    fireEvent.press(screen.getByText('Continue'));
    expect(onConfirm).toHaveBeenCalled();
  });
});
