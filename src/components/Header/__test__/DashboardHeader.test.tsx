import React from 'react';
import { render, fireEvent } from 'test-utils';
import { DashboardHeader } from '../DashboardHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs';
import { QUERY_KEY, SCREENS } from '@/constants';
import { queryClient } from '@/configs';

// Mock the useSafeAreaInsets hook
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: jest.fn(),
}));

// Mock the queryClient
jest.mock('@/configs', () => ({
  queryClient: {
    invalidateQueries: jest.fn(),
  },
}));

describe('DashboardHeader', () => {
  const mockNavigation = {
    goBack: jest.fn(),
    reset: jest.fn(),
  };

  const mockProps: (NativeStackHeaderProps | BottomTabHeaderProps) & {
    title?: string;
    hasBack?: boolean;
    hasCloseIcon?: boolean;
    headerStyle?: any;
    onGoBack?: () => void;
    layout?: any;
    options?: any;
  } = {
    navigation: mockNavigation as any,
    route: { name: 'TestRoute' } as any,
    title: 'Test Title',
    hasBack: true,
    hasCloseIcon: true,
    headerStyle: {},
    onGoBack: undefined,
    layout: {},
    options: {},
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
    const { getByText } = render(<DashboardHeader {...mockProps} />);
    expect(getByText('Test Title')).toBeTruthy();
  });

  it('should call navigation.goBack when the back button is pressed', () => {
    const { getByTestId } = render(<DashboardHeader {...mockProps} />);
    fireEvent.press(getByTestId('back-button'));
    expect(mockNavigation.goBack).toHaveBeenCalled();
  });

  it('should call navigation.reset and invalidate queries when the close button is pressed', () => {
    const { getByTestId } = render(<DashboardHeader {...mockProps} />);
    fireEvent.press(getByTestId('close-button'));
    expect(mockNavigation.reset).toHaveBeenCalledWith({
      index: 0,
      routes: [{ name: SCREENS.BOTTOM_TAB }],
    });
    expect(queryClient.invalidateQueries).toHaveBeenCalledWith({
      queryKey: QUERY_KEY.ACCOUNT_PORTFOLIO,
    });
  });
});
