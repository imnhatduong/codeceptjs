import { Accordion, Square } from 'tamagui';

// Icons
import { ChevronDownIcon } from '@/icons';

// Components
import { Text } from '../Text';

// Interfaces
import { AccordionItem } from '@/interfaces';

interface AccordionListProps {
  items: AccordionItem[];
}

export const AccordionList = ({ items }: AccordionListProps) => (
  <Accordion width="$full" type="multiple" paddingVertical="$6">
    {items.map((item, index) => (
      <Accordion.Item
        key={item.title}
        value={item.title}
        mb="$px"
        borderBottomWidth={index === items.length - 1 ? 0 : '$px'}
        borderBottomColor="$borderPrimary">
        <Accordion.Trigger
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
          borderWidth="$0"
          paddingVertical="$4">
          {({ open }: { open: boolean }) => (
            <>
              <Text size="small" weight="medium">
                {item.title}
              </Text>
              <Square animation="quick" rotate={open ? '180deg' : '0deg'}>
                <ChevronDownIcon />
              </Square>
            </>
          )}
        </Accordion.Trigger>
        <Accordion.HeightAnimator animation="medium">
          <Accordion.Content
            animation="medium"
            paddingVertical="$3"
            exitStyle={{ opacity: 0 }}>
            <Text size="small" weight="medium">
              {item.content}
            </Text>
          </Accordion.Content>
        </Accordion.HeightAnimator>
      </Accordion.Item>
    ))}
  </Accordion>
);
