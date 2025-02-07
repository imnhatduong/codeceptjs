import { render, fireEvent, screen } from 'test-utils';
import { SegmentedControl } from '..';

describe('SegmentedControl', () => {
  const props = {
    options: [{ label: 'Option 1', value: 'Option 1' }],
    selectedOption: 'Option 1',
  };

  it('renders without crashing', () => {
    render(<SegmentedControl {...props} />);
    props.options.forEach(option => {
      expect(screen.getByText(option.label)).toBeTruthy();
    });
  });

  it('calls onChange when an option is clicked', () => {
    const handleChange = jest.fn();
    render(<SegmentedControl {...props} onChange={handleChange} />);

    fireEvent.press(screen.getByText('Option 1'));
    expect(handleChange).toHaveBeenCalledWith('Option 1');
  });
});
