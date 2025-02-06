import React from 'react';
import { render } from 'test-utils';
import { BlurredContent } from '..';
import { isIOS } from '@/utils';
import { BlurView } from '@react-native-community/blur';
import Svg from 'react-native-svg';
import { View } from 'react-native';

// Mock the isIOS utility
jest.mock('@/utils', () => ({
  isIOS: jest.fn(),
}));

describe('BlurredContent', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the BlurredContent component with default props on iOS', () => {
    (isIOS as unknown as jest.Mock).mockReturnValue(true);
    const { getByTestId } = render(
      <BlurredContent>Test Content</BlurredContent>,
    );
    expect(getByTestId('BlurContainer')).toBeTruthy();
  });

  it('should render the BlurredContent component with default props on non-iOS', () => {
    (isIOS as unknown as jest.Mock).mockReturnValue(false);
    const { getByTestId } = render(
      <BlurredContent>Test Content</BlurredContent>,
    );
    expect(getByTestId('BlurContainer')).toBeTruthy();
  });

  it('should render the BlurredContent component with custom opacityBlur and intensity', () => {
    (isIOS as unknown as jest.Mock).mockReturnValue(true);
    const { getByTestId } = render(
      <BlurredContent opacityBlur={0.5} intensity="heavy">
        Test Content
      </BlurredContent>,
    );
    expect(getByTestId('BlurContainer')).toBeTruthy();
  });
});
