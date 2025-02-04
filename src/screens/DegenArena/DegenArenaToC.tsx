import { useRef, useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { ScrollView, XStack, YStack } from 'tamagui';
import { Check, ChevronsDown, X } from '@tamagui/lucide-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Constants
import { DEGEN_ARENA_POLICIES, SCREENS, Subsection } from '@/constants';
import { colors } from '@/themes/colors';

// Interfaces
import { DegenArenaOnboardingStackScreenProps } from '@/interfaces';

// Components
import { Button, Text, BlurredContent } from '@/components';
import { DegenArenaLayout } from '@/layouts';

// APIs
import { useEnrollArena } from '@/apis/points';
import { audioManager } from '@/configs';
import { DegenArenaSoundWrapper } from './DegenArenaSoundWrapper';

type DegenArenaToCScreenProps = DegenArenaOnboardingStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_TERMS_CONDITIONS
>;

export const DegenArenaToCScreen = ({
  navigation,
}: DegenArenaToCScreenProps) => {
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  const [hasReachedEnd, setHasReachedEnd] = useState(false);

  const handleAcceptToCSuccess = () => {
    navigation.navigate(SCREENS.DEGEN_ARENA_CREATE_USER);
  };

  const { mutateAsync: enrollArena, isPending: isLoadingEndRollArena } =
    useEnrollArena(handleAcceptToCSuccess);

  const renderSubsections = (subsections: Subsection[]) =>
    subsections.map((subsection, index) => (
      <YStack key={index} pl="$4" gap="$1">
        <XStack alignItems="flex-start">
          <Text opacity={0.8} marginRight="$2">
            •
          </Text>
          <Text opacity={0.8} weight="medium">
            {subsection.title}: {subsection.content}
          </Text>
        </XStack>

        {subsection.subsections && renderSubsections(subsection.subsections)}
      </YStack>
    ));

  const handleScrollDown = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentHeight = event.nativeEvent.contentSize.height;
    const contentOffsetY = event.nativeEvent.contentOffset.y;
    const visibleHeight = event.nativeEvent.layoutMeasurement.height;

    // Check if user has reached the bottom
    if (contentOffsetY + visibleHeight >= contentHeight - 10) {
      setHasReachedEnd(true); // User has reached the end
    }
  };

  const handleAcceptToC = () => {
    enrollArena();
  };

  const handleDeclineToc = () => {
    audioManager.stop();
    navigation.replace(SCREENS.BOTTOM_TAB, {
      screen: SCREENS.HOME,
    });
  };

  return (
    <DegenArenaSoundWrapper isPlaying={true}>
      <DegenArenaLayout>
        <YStack pos="relative" w="$full" flex={1}>
          <ScrollView
            ref={scrollViewRef}
            bounces={false}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={handleScroll}>
            <YStack
              w="$full"
              flex={1}
              px="$6"
              pt="$4"
              pb={insets.bottom + 100}
              gap="$4">
              <Text weight="bold" size="extraLarge">
                Terms of service and privacy policy
              </Text>

              {DEGEN_ARENA_POLICIES.map(
                ({ title, content, subsections }, index) => (
                  <YStack key={title} gap="$4">
                    <Text opacity={0.8} weight="medium">
                      {index + 1}. {title}
                    </Text>

                    {content && (
                      <Text opacity={0.8} weight="medium">
                        {content}
                      </Text>
                    )}
                    {subsections && (
                      <YStack gap="$1">{renderSubsections(subsections)}</YStack>
                    )}
                  </YStack>
                ),
              )}
            </YStack>
          </ScrollView>

          <BlurredContent
            intensity="dark"
            pos="absolute"
            right={0}
            left={0}
            bottom={0}>
            {hasReachedEnd ? (
              <XStack
                w="$full"
                h={72 + insets.bottom}
                alignItems="center"
                justifyContent="center"
                gap="$2.5"
                px="$6">
                <Button
                  fit
                  flex={1}
                  variant="outline"
                  startIcon={<X size={20} />}
                  bg="$black10"
                  elevationAndroid={0}
                  borderColor="$white70"
                  onPress={handleDeclineToc}>
                  Decline
                </Button>
                <Button
                  fit
                  flex={1}
                  startIcon={<Check size={20} color={colors.black10} />}
                  textStyle={{ color: '$black10' }}
                  isLoading={isLoadingEndRollArena}
                  onPress={handleAcceptToC}>
                  Accept
                </Button>
              </XStack>
            ) : (
              <XStack
                w="$full"
                h={72 + insets.bottom}
                alignItems="center"
                justifyContent="center"
                gap="$2.5"
                onPress={handleScrollDown}>
                <Text>Scroll down</Text>
                <ChevronsDown size={16} />
              </XStack>
            )}
          </BlurredContent>
        </YStack>
      </DegenArenaLayout>
    </DegenArenaSoundWrapper>
  );
};
