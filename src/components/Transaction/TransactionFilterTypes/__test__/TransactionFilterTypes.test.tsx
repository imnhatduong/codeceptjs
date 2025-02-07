import { render, fireEvent, screen } from 'test-utils';
import { TransactionFilterTypes } from '..';

describe('TransactionFilterTypes', () => {
  const defaultProps = {
    selectedTypes: [],
    onSelectTypes: jest.fn(),
  };

  it('calls onSelectTypes with empty array when All is selected', () => {
    const onSelectTypes = jest.fn();
    render(
      <TransactionFilterTypes
        {...defaultProps}
        onSelectTypes={onSelectTypes}
      />,
    );

    fireEvent.press(screen.getByText('All'));
    expect(onSelectTypes).toHaveBeenCalledWith([]);
  });
});
