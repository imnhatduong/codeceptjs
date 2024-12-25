import { render } from 'test-utils';
import { InputField } from '../index';
describe('InputField Snapshot', () => {
  it('should match the snapshot', () => {
    const placeholderText = 'Enter text';

    const { toJSON } = render(<InputField placeholder={placeholderText} />);

    expect(toJSON()).toMatchSnapshot();
  });
});
