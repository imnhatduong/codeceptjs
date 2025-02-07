import { render, screen } from 'test-utils';
import { VerifyOTP } from '..';
import { Text } from '../../Text';

jest.mock('../../PinInput', () => ({
  PinInput: () => <div data-testid="pin-input" />,
}));

jest.mock('../../ResendButton', () => ({
  ResendButton: () => <button data-testid="resend-button">Resend Code</button>,
}));

describe('VerifyOTP', () => {
  const defaultProps = {
    title: 'Verify OTP',
    description: <Text>Enter your OTP code</Text>,
    onComplete: jest.fn(),
    onResendOTP: jest.fn(),
  };

  it('renders title and description correctly', () => {
    render(<VerifyOTP {...defaultProps} />);
    expect(screen.getByText('Verify OTP')).toBeTruthy();
    expect(screen.getByText('Enter your OTP code')).toBeTruthy();
  });
});
