import { render, screen, fireEvent } from 'test-utils';
import { SetupAuthenticator } from '../index';

jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

describe('SetupAuthenticator Component', () => {
  test('renders SetupAuthenticator component', () => {
    render(
      <SetupAuthenticator
        secret="test-secret"
        uri="test-uri"
        onPressContinue={jest.fn()}
      />,
    );
    expect(screen.getByTestId('setup-authenticator')).toBeTruthy();
    expect(screen.getByTestId('qr-code')).toBeTruthy();
  });

  test('displays the correct title', () => {
    render(
      <SetupAuthenticator
        secret="test-secret"
        uri="test-uri"
        onPressContinue={jest.fn()}
      />,
    );
    const titleElement = screen.getByText(/Set up authenticator/i);
    expect(titleElement).toBeTruthy();
  });

  test('calls the onSubmit function when the form is submitted', () => {
    const mockOnSubmit = jest.fn();
    render(
      <SetupAuthenticator
        secret="test-secret"
        uri="test-uri"
        onPressContinue={mockOnSubmit}
      />,
    );
    const submitButton = screen.getByTestId('continue-button');
    fireEvent.press(submitButton);
    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
  });

  test('displays the truncated secret code', () => {
    render(
      <SetupAuthenticator
        secret="12345678abcdef"
        uri="test-uri"
        onPressContinue={jest.fn()}
      />,
    );
    const truncatedCodeElement = screen.getByText(/123456...cdef/i);
    expect(truncatedCodeElement).toBeTruthy();
  });
});
