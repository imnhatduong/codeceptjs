import { Stack, styled, GetProps, Image, XStack } from 'tamagui';
import { LinearGradient } from '@tamagui/linear-gradient';
import { YStack } from 'tamagui';
import { Text } from '../Text';
import { formatNumberShort } from '@/utils';

const ProgressTrack = styled(Stack, {
  name: 'ProgressTrack',
  height: 6,
  overflow: 'hidden',
  borderRadius: 6,
  backgroundColor: '$backgroundPress',
  position: 'relative',
});

const ProgressIndicator = styled(LinearGradient, {
  name: 'ProgressIndicator',
  position: 'absolute',
  height: '100%',
  width: '100%',
});

type ProgressProps = GetProps<typeof ProgressTrack> & {
  progress: number;
  total: number;
};

export const DegenProgress = ({ progress, total, ...props }: ProgressProps) => {
  const percentage = Math.min(Math.max((progress / total) * 100, 0), 100);

  return (
    <YStack gap="$1">
      <Stack>
        <ProgressTrack position="relative" {...props}>
          <LinearGradient
            position="absolute"
            width="100%"
            height="100%"
            colors={['$white60', '$white60']}
          />

          <ProgressIndicator
            colors={['#AC8961', '#E9C46F', '#A17D53', '#E9C46F', '#AC8961']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              width: `${percentage}%`,
            }}
          />
        </ProgressTrack>

        <Image
          source={require('@/assets/images/shield.png')}
          style={{
            position: 'absolute',
            left: `${percentage}%`,
            transform: [{ translateX: '-50%' }, { translateY: -11 }],
          }}
        />
      </Stack>
      <XStack justifyContent="space-between" opacity={0.5}>
        <Text flex={1} color="$white" size="tiny">
          Total XP
        </Text>
        <Text flex={1} color="$white" textAlign="right" size="tiny">
          {formatNumberShort(progress)} / {formatNumberShort(total)} XP
        </Text>
      </XStack>
    </YStack>
  );
};
