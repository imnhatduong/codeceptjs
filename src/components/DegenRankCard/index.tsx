import { ReactNode } from 'react';
import { Image, Stack, XStack, YStack } from 'tamagui';
import { LinearGradient } from '@tamagui/linear-gradient';
import { Text } from '../Text';
import { ASSET_DETAIL_MOCK } from '@/mocks/assets';
import { formatExperience } from '@/utils';

const RANK_STYLES = {
  TOP1: {
    border: ['#69A2EE', '#3EDAE9', '#0C5FBA', '#00F7FF', '#6E79DF'],
    background: ['#00F7FF1A', '#0C5FBA1A'],
    image: require('@/assets/images/blue-crown.png'),
    rankNumber: require('@/assets/images/top-one.png'),
    rankNumberPosition: {
      right: 45,
      top: 12,
    },
    rankImageWidth: 26,
  },
  TOP2: {
    border: ['#752C38', '#A13824', '#952A24', '#FFD568', '#64171E'],
    background: ['#FFD5681A', '#A138241A'],
    image: require('@/assets/images/red-crown.png'),
    rankNumber: require('@/assets/images/top-two.png'),
    rankNumberPosition: {
      right: 27,
      top: 12,
    },
    rankImageWidth: 28,
  },
  TOP3: {
    border: ['#3C1B69', '#D157E3', '#FFB2F6', '#DC78F0', '#641B67'],
    background: ['#FFB2F61A', '#D157E31A'],
    image: require('@/assets/images/purple-crown.png'),
    rankNumber: require('@/assets/images/top-three.png'),
    rankNumberPosition: {
      right: 35,
      top: 19,
    },
    rankImageWidth: 27,
  },
  BASE: {
    border: ['#AC8961', '#E9C46F', '#A17D53', '#E9C46F', '#AC8961'],
    background: ['#FFFFFF1A', '#AC89611A'],
    image: undefined,
    rankNumber: undefined,
    rankNumberPosition: undefined,
    rankImageWidth: undefined,
  },
};

interface DegenRankCardProps {
  userName?: string;
  experience?: number;
  ranking?: 1 | 2 | 3;
  image?: string;
  children?: ReactNode;
}

export const DegenRankCard = ({
  userName,
  experience,
  ranking = 1,
  image,
  children,
}: DegenRankCardProps) => {
  const styles = ranking ? RANK_STYLES[`TOP${ranking}`] : RANK_STYLES.BASE;

  return (
    <Stack width="$full" position="relative">
      <LinearGradient
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        borderRadius="$5"
        colors={styles.border}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <YStack
        justifyContent="center"
        alignItems="center"
        backgroundColor="$primary"
        borderRadius={19}
        marginVertical={1.5}
        marginHorizontal={2}>
        <LinearGradient
          position="absolute"
          width="$full"
          height="$full"
          borderRadius="$5"
          colors={styles.background}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        {children ? (
          children
        ) : (
          <XStack w="$full" gap="$4" p="$4" justifyContent="flex-start">
            <Image
              borderRadius="$full"
              borderWidth="$px"
              borderColor="$green35"
              src={image ? image : ASSET_DETAIL_MOCK.image.small}
              w={52}
              h={52}
            />

            <YStack gap="$1">
              <Text size="medium" weight="medium">
                {userName}
              </Text>
              <Text size="small">{formatExperience(experience || 0)}</Text>
            </YStack>

            {styles.rankNumberPosition && (
              <Stack
                position="absolute"
                right={styles.rankNumberPosition.right}
                top={styles.rankNumberPosition.top}>
                <Image source={styles.rankNumber} />
              </Stack>
            )}
          </XStack>
        )}
      </YStack>

      <Stack
        position="absolute"
        top={-10}
        left="50%"
        style={{
          transform: [{ translateX: -41 }],
        }}>
        <Stack position="relative">
          <Image source={require('@/assets/images/frame-crown.png')} />
          {styles.image && styles.rankImageWidth && (
            <Image
              source={styles.image}
              position="absolute"
              left="50%"
              bottom={3}
              transform={[{ translateX: -(styles.rankImageWidth / 2) }]}
            />
          )}
        </Stack>
      </Stack>
    </Stack>
  );
};
