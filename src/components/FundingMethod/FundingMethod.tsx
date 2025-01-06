import { memo } from 'react';

import { ImageSourcePropType, Pressable } from 'react-native';
import { XStack, YStack, Image } from 'tamagui';
import { Text } from '../Text';

type Props = {
  name: string;
  description: string;
  image: ImageSourcePropType;
  isComingSoon?: boolean;
  onPress?: () => void;
};

const FundingMethodBase = ({
  name,
  description,
  isComingSoon,
  image,
  onPress,
}: Props) => (
  <Pressable onPress={onPress}>
    <XStack w="$full" bw="$px" borderColor="$green60" borderRadius="$4">
      <Image
        source={require('@/assets/images/base.png')}
        position="absolute"
        opacity={isComingSoon ? 0.4 : 1}
        br="$4"
        w="$full"
        zIndex={-1}
      />
      <Image
        source={require('@/assets/images/texture.png')}
        position="absolute"
        opacity={isComingSoon ? 0.4 : 1}
        w="$full"
        br="$4"
      />
      <Image
        source={require('@/assets/images/bg-shine.png')}
        position="absolute"
        opacity={isComingSoon ? 0.4 : 1}
        br="$4"
        w="$full"
      />
      <XStack
        opacity={isComingSoon ? 0.4 : 1}
        w="$16"
        h="$16"
        mt="$6"
        ml="$6"
        justifyContent="center"
        alignItems="center">
        <Image source={image} />
      </XStack>
      <YStack flex={1} ml="$4" p="$6" pl={0}>
        <XStack>
          <Text size="large" weight="bold" opacity={isComingSoon ? 0.4 : 1}>
            {name}
          </Text>
          {isComingSoon && (
            <Text
              size="extraTiny"
              color="$green"
              p="$1"
              bg="#13392C80"
              position="absolute"
              zIndex={1000}
              left="$13"
              top="$0.5"
              borderRadius="$md">
              Coming soon
            </Text>
          )}
        </XStack>
        <Text size="small" opacity={isComingSoon ? 0.4 : 0.8} mt="$2">
          {description}
        </Text>
      </YStack>
    </XStack>
  </Pressable>
);

export const FundingMethod = memo(FundingMethodBase);
