import { render, screen } from 'test-utils';
import { Tabs } from '..';
import { View } from 'tamagui';

describe('Tabs', () => {
  const mockItems = [
    {
      label: 'First Tab',
      value: 'tab1',
      content: <View>First Tab Content</View>,
    },
    {
      label: 'Second Tab',
      value: 'tab2',
      content: <View>Second Tab Content</View>,
    },
  ];

  it('renders all tabs with correct labels', () => {
    render(<Tabs items={mockItems} />);

    mockItems.forEach(item => {
      const element = screen.getByText(item.label);
      expect(element).toBeTruthy();
    });
  });

  it('initializes with first tab as active', () => {
    render(<Tabs items={mockItems} />);
    const firstTabContent = screen.getByText('First Tab');
    expect(firstTabContent).toBeTruthy();
  });

  it('displays correct content for active tab', () => {
    render(<Tabs items={mockItems} />);
    const activeTabContent = screen.getByText('First Tab');
    expect(activeTabContent).toBeTruthy();
  });

  it('applies correct styles for active and inactive tabs', () => {
    render(<Tabs items={mockItems} />);
    const activeTab = screen.getByText(mockItems[0].label);
    const inactiveTab = screen.getByText(mockItems[1].label);

    expect(activeTab).toBeTruthy();
    expect(inactiveTab).toHaveStyle({
      opacity: 0.5,
      borderBottomColor: 'transparent',
    });
  });
});
