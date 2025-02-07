import { render, screen, fireEvent } from 'test-utils';
import { MfaItem } from '../MfaItem';

const mockOnDelete = jest.fn();
const props = {
  id: '1',
  order: 1,
  onDelete: mockOnDelete,
};

describe('MfaItem', () => {
  const renderComponent = () => {
    render(
      <MfaItem id={props.id} order={props.order} onDelete={props.onDelete} />,
    );
  };
  test('renders correctly', () => {
    renderComponent();
    expect(screen.getByText('Authenticator app 1')).toBeTruthy();
  });

  test('calls onDelete when trash icon is pressed', () => {
    renderComponent();

    const button = screen.getByTestId('delete-mfa');
    fireEvent.press(button);
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });
});
