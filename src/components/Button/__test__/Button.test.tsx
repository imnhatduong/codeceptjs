import { Button } from '../index';
import { render } from 'test-utils';

describe('Button', () => {
  it('should render properly', () => {
    const { toJSON } = render(<Button>Press me</Button>);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render correct content in the button', () => {
    const { getByText } = render(<Button>Press me</Button>);
    expect(getByText('Press me')).toBeTruthy();
  });

  it('should render the Button with isLoading prop', () => {
    const { getByTestId } = render(<Button isLoading>Press me</Button>);
    const spinner = getByTestId('spinner');
    expect(spinner).toBeTruthy();
  });

  it('should disable the Button when disabled prop is true', () => {
    const { getByText } = render(<Button disabled>Press me</Button>);

    const button = getByText('Press me').parent;

    expect(button?.props.disabled).toBe(true);
  });
});
