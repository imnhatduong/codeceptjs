import { XStack } from 'tamagui';
import { ChevronRight, Route } from '@tamagui/lucide-icons';
import { Button } from '../Button';
import { Text } from '../Text';
import { CountDownCircle } from '@/icons/CountDownCircle';

import { MAX_COUNTDOWN_TIME } from '@/constants';

import { getIconByChainId } from '@/utils';
import { Quote } from '@defi-app/sdk';

type Props = {
  timeLeft: number;
  quote: Quote;
  onPress: () => void;
};

export const RouteButton = ({ timeLeft, quote, onPress }: Props) => (
  <Button
    bg="$green70"
    borderWidth={1}
    borderColor="$green35"
    onPress={onPress}
    px="$4"
    testID="route-button">
    <XStack
      w="$full"
      alignItems="center"
      gap="$2"
      justifyContent="space-between">
      <XStack alignItems="center" gap="$2">
        <Route size="$5" opacity={0.9} />
        <Text weight="bold">View route</Text>
      </XStack>
      <XStack w="$10" alignItems="center" gap="$1">
        <CountDownCircle
          size={14}
          maximum={MAX_COUNTDOWN_TIME}
          remaining={timeLeft}
        />
        <Text size="small" opacity={0.8}>
          {timeLeft}s
        </Text>
      </XStack>
      <XStack alignItems="center" bg="$white60" px="$4" py="$1" br="$full">
        <Text size="tiny">ETA: {quote.totalExecutionDuration}s</Text>
        <XStack ml="$1">
          <XStack w={10} h={10}>
            {getIconByChainId(quote.executionChainIds[0], '$3')}
            <XStack ml={-5}>
              {getIconByChainId(quote.destinationChainIds[0], '$3')}
            </XStack>
          </XStack>
        </XStack>
      </XStack>
      <ChevronRight size="$5" opacity={0.9} />
    </XStack>
  </Button>
);
