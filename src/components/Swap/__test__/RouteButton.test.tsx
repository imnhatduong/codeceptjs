import React from 'react';
import { render, screen, fireEvent } from 'test-utils';
import { RouteButton } from '../RouteButton';
import { Quote } from '@defi-app/sdk';
import { MAX_COUNTDOWN_TIME } from '@/constants';
import { getIconByChainId } from '@/utils';

// Mock the getIconByChainId function
jest.mock('@/utils', () => ({
  getIconByChainId: jest.fn(),
}));

describe('RouteButton', () => {
  const mockOnPress = jest.fn();
  const mockQuote: any = {
    status: '',
    sourceAssetId: '',
    sourceAmount: '0',
    sourceAmountUsd: 0,
    destinationAssetId: '2',
    totalExecutionDuration: 120,
    executionChainIds: [1],
    destinationChainIds: [2],
    destinationAmountBeforeFee: '0',
    destinationAmountMinBeforeFee: '0',
    feeInSourceToken: '0',
    feeInDestinationToken: '0',
    destinationAmountBeforeFeeUsd: 0,
    destinationAmountMinBeforeFeeUsd: 0,
    feeInUsd: 0,
    providerFeeUsd: 0,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls onPress when the button is pressed', () => {
    render(
      <RouteButton timeLeft={60} quote={mockQuote} onPress={mockOnPress} />,
    );

    fireEvent.press(screen.getByTestId('route-button'));

    expect(mockOnPress).toHaveBeenCalled();
  });

  it('renders countdown circle and time left text correctly', () => {
    render(
      <RouteButton timeLeft={60} quote={mockQuote} onPress={mockOnPress} />,
    );

    expect(screen.getByText('60s')).toBeTruthy();
    expect(screen.getByTestId('countdown-circle')).toBeTruthy();
  });

  it('renders ETA text and chain icons correctly', () => {
    render(
      <RouteButton timeLeft={60} quote={mockQuote} onPress={mockOnPress} />,
    );

    expect(screen.getByText('ETA: 120s')).toBeTruthy();
    expect(getIconByChainId).toHaveBeenCalledWith(1, '$3');
    expect(getIconByChainId).toHaveBeenCalledWith(2, '$3');
  });
});
