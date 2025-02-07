import React from 'react';
import { render, fireEvent } from 'test-utils';
import { AutoFillAmount } from '..';

jest.mock('react-native-keyboard-controller', () => ({
  KeyboardToolbar: ({ content }: { content: React.ReactNode }) => (
    <>{content}</>
  ),
  KeyboardGestureArea: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

describe('AutoFillAmount', () => {
  it('should render the AutoFillAmount component', () => {
    const { getByText } = render(<AutoFillAmount onAutoFill={() => {}} />);
    expect(getByText('25%')).toBeTruthy();
    expect(getByText('50%')).toBeTruthy();
    expect(getByText('75%')).toBeTruthy();
    expect(getByText('MAX')).toBeTruthy();
  });

  it('should call onAutoFill with the correct value when a label is pressed', () => {
    const onAutoFillMock = jest.fn();
    const { getByText } = render(
      <AutoFillAmount onAutoFill={onAutoFillMock} />,
    );

    fireEvent.press(getByText('25%'));
    expect(onAutoFillMock).toHaveBeenCalledWith(0.25);

    fireEvent.press(getByText('50%'));
    expect(onAutoFillMock).toHaveBeenCalledWith(0.5);

    fireEvent.press(getByText('75%'));
    expect(onAutoFillMock).toHaveBeenCalledWith(0.75);

    fireEvent.press(getByText('MAX'));
    expect(onAutoFillMock).toHaveBeenCalledWith(1);
  });
});
