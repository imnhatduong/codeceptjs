import { render } from 'test-utils';
import { BlurredButton } from '..';

jest.mock('@solana/web3.js', () => {
  return {
    PublicKey: jest.fn().mockImplementation(address => {
      const isValid = address.length === 44; // Example validation logic
      return {
        toBase58: jest.fn().mockReturnValue(address),
        isOnCurve: jest.fn().mockReturnValue(isValid),
      };
    }),
  };
});

describe('BlurredButton', () => {
  it('should render the BlurredButton component with default props', () => {
    const { getByText } = render(<BlurredButton>Click me</BlurredButton>);
    expect(getByText('Click me')).toBeTruthy();
  });

  it('should render the BlurredButton component with custom opacityBlur and blurredStyles', () => {
    const { getByText } = render(
      <BlurredButton
        opacityBlur={0.5}
        blurredStyles={{ backgroundColor: 'red' }}>
        Click me
      </BlurredButton>,
    );
    expect(getByText('Click me')).toBeTruthy();
  });

  it('should render the correct children', () => {
    const { getByText } = render(<BlurredButton>Click me</BlurredButton>);
    expect(getByText('Click me')).toBeTruthy();
  });
});
