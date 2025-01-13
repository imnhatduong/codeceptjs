import { YStack } from 'tamagui';
import { Text } from '../Text';

type Props = {
  title: string;
  description: string | JSX.Element;
};

export const MainHeading = ({ title, description }: Props) => (
  <YStack gap="$2">
    <Text size="extraLarge" weight="bold">
      {title}
    </Text>
    <Text size="small" opacity={0.8}>
      {description}
    </Text>
  </YStack>
);
