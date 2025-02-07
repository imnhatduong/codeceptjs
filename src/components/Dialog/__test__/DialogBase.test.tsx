import { render, fireEvent, screen } from 'test-utils';
import { DialogBase } from '../DialogBase';

describe('DialogBase', () => {
  const defaultProps = {
    open: true,
    title: 'Test Dialog',
    message: 'This is a test message',
    buttonLabel: 'Confirm',
    onPress: jest.fn(),
  };

  it('renders dialog content when open', () => {
    render(<DialogBase {...defaultProps} />);
    expect(screen.getByText('Test Dialog')).toBeTruthy();
    expect(screen.getByText('This is a test message')).toBeTruthy();
  });

  it('does not render when closed', () => {
    render(<DialogBase {...defaultProps} open={false} />);
    expect(screen.queryByText('Test Dialog')).toBeNull();
  });

  it('calls onPress when button is clicked', () => {
    const onPress = jest.fn();
    render(<DialogBase {...defaultProps} onPress={onPress} />);
    fireEvent.press(screen.getByText('Confirm'));
    expect(onPress).toHaveBeenCalled();
  });
});
