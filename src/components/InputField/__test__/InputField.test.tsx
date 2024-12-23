import { InputField } from '../index';
import { render, fireEvent, screen } from 'test-utils';
describe('InputField Snapshot', () => {
  it('should match the snapshot', () => {
    const mockOnSubmit = jest.fn();
    const placeholderText = 'Enter text';

    const { toJSON } = render(
      <InputField onSubmit={mockOnSubmit} placeholder={placeholderText} />,
    );

    expect(toJSON()).toMatchSnapshot();
  });
});

describe('InputField', () => {
  it('should call onSubmit with the correct input', () => {
    const mockOnSubmit = jest.fn();
    const placeholderText = 'Enter text';
    const inputText = 'Test input';

    render(
      <InputField onSubmit={mockOnSubmit} placeholder={placeholderText} />,
    );

    const input = screen.getByPlaceholderText(placeholderText);
    fireEvent.changeText(input, inputText);

    const button = screen.getByText('Submit');
    fireEvent.press(button);

    expect(mockOnSubmit).toHaveBeenCalledWith(inputText);
  });
});
