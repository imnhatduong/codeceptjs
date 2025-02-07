import React from 'react';
import { render, screen } from 'test-utils';
import { RoutingItem } from '../RoutingItem';
import { Text } from '../../Text';

describe('RoutingItem', () => {
  const defaultProps = {
    value: 'Main Text',
  };

  it('renders the main text correctly', () => {
    render(<RoutingItem {...defaultProps} />);

    expect(screen.getByText('Main Text')).toBeTruthy();
  });

  it('renders the subText correctly when provided', () => {
    render(<RoutingItem {...defaultProps} subText={<Text>Sub Text</Text>} />);

    expect(screen.getByText('Sub Text')).toBeTruthy();
  });

  it('renders the icon correctly when provided', () => {
    const icon = <Text>Icon</Text>;
    render(<RoutingItem {...defaultProps} icon={icon} />);

    expect(screen.getByText('Icon')).toBeTruthy();
  });

  it('renders the bridgeIcon correctly when provided', () => {
    const bridgeIcon = <Text>Bridge Icon</Text>;
    render(<RoutingItem {...defaultProps} bridgeIcon={bridgeIcon} />);

    expect(screen.getByText('Bridge Icon')).toBeTruthy();
  });

  it('applies the correct styles', () => {
    render(<RoutingItem {...defaultProps} opacity={0.5} w={300} />);

    const container = screen.getByTestId('routing-item-container');
    expect(container).toHaveStyle({
      opacity: 0.5,
      width: 300,
    });
  });
});
