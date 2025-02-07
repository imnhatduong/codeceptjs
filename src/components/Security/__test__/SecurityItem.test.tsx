import { render, fireEvent, screen } from 'test-utils';
import { SecurityItem } from '../SecurityItem';

describe('SecurityItem', () => {
  const props = {
    title: 'Mfa',
    description: 'security',
    isChecked: false,
    icon: <></>,
    label: 'enabled',
    onChange: jest.fn(),
    onDetail: jest.fn(),
  };

  test('renders correctly', () => {
    render(<SecurityItem {...props} />);
    expect(screen.getByText(props.title)).toBeTruthy();
    expect(screen.getByText(props.description)).toBeTruthy();
    expect(screen.getByText(props.label)).toBeTruthy();
  });

  test('calls onDetail when title is pressed', () => {
    render(<SecurityItem {...props} />);
    const titleElement = screen.getByText(props.title);
    fireEvent.press(titleElement);
    expect(props.onDetail).toHaveBeenCalled();
  });

  test('does not render label if not provided', () => {
    render(<SecurityItem {...props} label={undefined} />);
    expect(screen.queryByText(props.label)).toBeNull();
  });

  test('calls onChange when switch is toggled', async () => {
    render(<SecurityItem {...props} />);
    const switchElement = screen.getByTestId('security-switch');

    fireEvent.press(switchElement);
    expect(props.onChange).toHaveBeenCalled();
  });
});
