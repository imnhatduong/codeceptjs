import { render, screen } from 'test-utils';
import { Text } from '..';

describe('Text', () => {
  it('renders text content correctly', () => {
    render(<Text>Hello World</Text>);
    expect(screen.getByText('Hello World')).toBeTruthy();
  });

  it('applies default variants correctly', () => {
    render(<Text testID="test-text">Default Text</Text>);

    const textElement = screen.getByTestId('test-text');
    expect(textElement).toBeTruthy();
  });
});
