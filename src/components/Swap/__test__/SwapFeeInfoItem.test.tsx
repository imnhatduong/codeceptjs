import React from 'react';
import { render, screen } from 'test-utils';
import { SwapFeeInfoItem } from '../SwapFeeInfoItem';
import { formatValue } from '@/utils';
import { Text } from '../../Text';

jest.mock('@/utils', () => ({
  formatValue: jest.fn(),
}));

describe('SwapFeeInfoItem', () => {
  const mockFormatValue = formatValue as jest.Mock;

  beforeEach(() => {
    mockFormatValue.mockImplementation(value => value.toString());
  });

  it('renders correctly with string label', () => {
    const { toJSON } = render(
      <SwapFeeInfoItem label="Test Label" value={10} />,
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('renders correctly with ReactNode label', () => {
    const { toJSON } = render(
      <SwapFeeInfoItem label={<Text>Test Label</Text>} value={10} />,
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('displays the label correctly', () => {
    render(<SwapFeeInfoItem label="Test Label" value={10} />);
    expect(screen.getByText('Test Label')).toBeTruthy();
  });

  it('formats and displays the value correctly', () => {
    render(<SwapFeeInfoItem label="Test Label" value={10} />);
    expect(mockFormatValue).toHaveBeenCalledWith(10);
    expect(screen.getByText('10')).toBeTruthy();
  });

  it('applies valueColor correctly', () => {
    render(<SwapFeeInfoItem label="Test Label" value={10} valueColor="red" />);
    const valueText = screen.getByText('10');
    const style = valueText.props.style;
    expect(style).toMatchObject({ color: 'red' });
  });

  it('applies orange color if value/inputAmount > 0.05', () => {
    render(<SwapFeeInfoItem label="Test Label" value={10} inputAmount={100} />);
    const valueText = screen.getByText('10');
    const style = valueText.props.style;
    expect(style).toMatchObject({ color: '#FFAE31' }); // $orange20
  });

  it('renders valueIcon correctly', () => {
    render(
      <SwapFeeInfoItem
        label="Test Label"
        value={10}
        valueIcon={<Text>Icon</Text>}
      />,
    );
    expect(screen.getByText('Icon')).toBeTruthy();
  });

  it('renders secondLine correctly', () => {
    render(
      <SwapFeeInfoItem
        label="Test Label"
        value={10}
        secondLine={<Text>Second Line</Text>}
      />,
    );
    expect(screen.getByText('Second Line')).toBeTruthy();
  });
});
