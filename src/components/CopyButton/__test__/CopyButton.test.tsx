import React from 'react';
import { render, screen, fireEvent, act } from 'test-utils';
import { CopyButton } from '..';
import { setStringAsync } from 'expo-clipboard';
import { Text } from '../../Text';

// Mock the clipboard function
jest.mock('expo-clipboard', () => ({
  setStringAsync: jest.fn(),
}));

describe('CopyButton', () => {
  const value = 'Test copy value';

  it('calls setStringAsync with the correct value when pressed', async () => {
    render(<CopyButton value={value} testID="copy-button" />);

    await act(async () => {
      fireEvent.press(screen.getByTestId('copy-button'));
    });

    expect(setStringAsync).toHaveBeenCalledWith(value);
  });

  it('renders default text "Copy" when no children are provided', async () => {
    render(<CopyButton value={value} testID="copy-button" />);

    expect(screen.getByText('Copy')).toBeTruthy();
  });

  it('renders custom children when provided', async () => {
    render(
      <CopyButton value={value} testID="copy-button">
        <Text>Custom Text</Text>
      </CopyButton>,
    );

    expect(screen.getByText('Custom Text')).toBeTruthy();
  });
});
