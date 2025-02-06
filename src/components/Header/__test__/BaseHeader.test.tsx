import React from 'react';
import { render, fireEvent } from 'test-utils';
import { BaseHeader } from '../BaseHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Mock the useSafeAreaInsets hook
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: jest.fn(),
}));

describe('BaseHeader', () => {
  const mockNavigation = {
    goBack: jest.fn(),
  };

  const mockProps: NativeStackHeaderProps = {
    navigation: mockNavigation as any,
    route: {} as any,
    options: {},
    back: undefined,
  };

  beforeEach(() => {
    (useSafeAreaInsets as jest.Mock).mockReturnValue({
      top: 10,
      bottom: 0,
      left: 0,
      right: 0,
    });
  });

  it('should render correctly', () => {
    const { getByTestId } = render(<BaseHeader {...mockProps} />);
    expect(getByTestId('base-header')).toBeTruthy();
  });

  it('should call navigation.goBack when the back button is pressed', () => {
    const { getByTestId } = render(<BaseHeader {...mockProps} />);
    fireEvent.press(getByTestId('back-button'));
    expect(mockNavigation.goBack).toHaveBeenCalled();
  });
});
