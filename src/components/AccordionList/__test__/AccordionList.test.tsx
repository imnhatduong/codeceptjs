import { render, fireEvent } from 'test-utils';
import { AccordionList } from '../';
import { AccordionItem } from '@/interfaces';

const items: AccordionItem[] = [
  { title: 'Item 1', content: 'Content 1' },
  { title: 'Item 2', content: 'Content 2' },
];

describe('AccordionList', () => {
  it('should render the AccordionList with items', () => {
    const { getByText } = render(<AccordionList items={items} />);
    expect(getByText('Item 1')).toBeTruthy();
    expect(getByText('Item 2')).toBeTruthy();
  });

  it('should render the correct number of items', () => {
    const { getAllByText } = render(<AccordionList items={items} />);
    const titles = getAllByText(/Item/);
    expect(titles.length).toBe(items.length);
  });

  it('should toggle content visibility when an item is clicked', () => {
    const { getByText, queryByText } = render(<AccordionList items={items} />);

    const item1 = getByText('Item 1');
    fireEvent.press(item1);
    expect(getByText('Content 1')).toBeTruthy();

    fireEvent.press(item1);
    expect(queryByText('Content 1')).toBeNull();
  });
});
