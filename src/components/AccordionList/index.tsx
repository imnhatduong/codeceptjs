import { Accordion, Square, XStack } from 'tamagui';

// Icons
import { ChevronDown } from '@tamagui/lucide-icons';

// Components
import { Text } from '../Text';

// Interfaces
import { AccordionItem } from '@/interfaces';

interface AccordionListProps {
  items: AccordionItem[];
}

export const AccordionList = ({ items }: AccordionListProps) => (
  <Accordion
    testID="faq-accordion"
    width="$full"
    type="multiple"
    paddingVertical="$6">
    {items.map((item, index) => (
      <Accordion.Item
        key={item.title}
        value={item.title}
        mb="$px"
        borderBottomWidth={index === items.length - 1 ? 0 : '$px'}
        borderBottomColor="$borderPrimary">
        <Accordion.Trigger borderWidth="$0">
          {({ open }: { open: boolean }) => (
            <XStack
              justifyContent="space-between"
              alignItems="center"
              paddingVertical="$4"
              {...(open && { paddingBottom: '$0' })}>
              <Text size="small" weight="medium">
                {item.title}
              </Text>
              <Square animation="quick" rotate={open ? '180deg' : '0deg'}>
                <ChevronDown size={20} />
              </Square>
            </XStack>
          )}
        </Accordion.Trigger>
        <Accordion.Content paddingVertical="$3">
          <Text size="small" weight="medium" opacity={0.8}>
            {item.content}
          </Text>
        </Accordion.Content>
      </Accordion.Item>
    ))}
  </Accordion>
);
