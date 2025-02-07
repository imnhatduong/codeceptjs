import { render, screen } from 'test-utils';
import { SwapInfoItem } from '../SwapInfoItem';
import { Text } from '../../Text';

describe('SwapInfoItem', () => {
  it('renders title and value correctly', () => {
    render(<SwapInfoItem title="Test Title" value="Test Value" />);
    expect(screen.getByText('Test Title')).toBeTruthy();
    expect(screen.getByText('Test Value')).toBeTruthy();
  });

  it('applies underline style when hasUnderline is true', () => {
    render(<SwapInfoItem title="Test Title" value="Test Value" hasUnderline />);
    const valueText = screen.getByText('Test Value');
    expect(valueText.props.style).toMatchObject({
      textDecorationLine: 'underline',
      textDecorationStyle: 'dotted',
    });
  });

  it('does not apply underline style when hasUnderline is false', () => {
    render(
      <SwapInfoItem
        title="Test Title"
        value="Test Value"
        hasUnderline={false}
      />,
    );
    const valueText = screen.getByText('Test Value');
    expect(valueText.props.style).toMatchObject({
      textDecorationLine: 'none',
      textDecorationStyle: 'solid',
    });
  });

  it('renders value as JSX element correctly', () => {
    render(<SwapInfoItem title="Test Title" value={<Text>JSX Value</Text>} />);
    expect(screen.getByText('JSX Value')).toBeTruthy();
  });
});
