import { Tabs as TabsBase } from 'tamagui';
import { Text } from '../Text';
import { ReactNode, useState } from 'react';

interface TabItem {
  label: string;
  value: string;
  content: ReactNode;
}

interface TabsProps {
  items: TabItem[];
}

export const Tabs = ({ items }: TabsProps) => {
  const [activeTab, setActiveTab] = useState<string>(items[0].value);

  return (
    <TabsBase
      w="$full"
      gap="$6"
      flexDirection="column"
      value={activeTab}
      onValueChange={setActiveTab}>
      <TabsBase.List
        borderBottomWidth="$px"
        borderBottomColor="$borderPrimary"
        gap="$2">
        {items.map(({ label, value }) => {
          const isActive = activeTab === value;

          return (
            <TabsBase.Tab
              height="auto"
              minWidth="$11"
              key={`tab-label-${value}`}
              value={value}>
              <Text
                py="$3"
                weight="medium"
                size="small"
                borderBottomWidth="$0.5"
                {...(isActive
                  ? { borderBottomColor: '$white10' }
                  : { opacity: 0.5, borderBottomColor: 'transparent' })}>
                {label}
              </Text>
            </TabsBase.Tab>
          );
        })}
      </TabsBase.List>

      {items.map(({ value, content }) => (
        <TabsBase.Content key={`tab-content-${value}`} value={value}>
          {content}
        </TabsBase.Content>
      ))}
    </TabsBase>
  );
};
