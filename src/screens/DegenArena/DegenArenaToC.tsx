import { useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
} from 'react-native';
import { ScrollView, View, XStack, YStack } from 'tamagui';
import { BlurView } from '@react-native-community/blur';
import { Check, ChevronsDown, X } from '@tamagui/lucide-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Constants
import { DEGEN_ARENA_POLICIES, SCREENS, Subsection } from '@/constants';
import { colors } from '@/themes/colors';

// Interfaces
import { DegenArenaStackScreenProps } from '@/interfaces';

// Components
import { Button, Text } from '@/components';
import { DegenArenaLayout } from '@/layouts';

type DegenArenaScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_TERMS_CONDITIONS
>;

export const DegenArenaToCScreen = ({ navigation }: DegenArenaScreenProps) => {
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  const [hasReachedEnd, setHasReachedEnd] = useState(false);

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
    navigation.navigate(SCREENS.DEGEN_ARENA_DASHBOARD);
  };

  const handleDeclineToc = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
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
            pt={insets.top + 20}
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

        <View
          alignItems="center"
          justifyContent="center"
          pos="absolute"
          right={0}
          left={0}
          bottom={0}
          pb={insets.bottom}>
          <BlurView
            overlayColor="transparent"
            blurType="dark"
            blurAmount={1}
            style={StyleSheet.absoluteFillObject}
          />
          {hasReachedEnd ? (
            <XStack
              alignItems="center"
              justifyContent="center"
              gap="$2.5"
              p="$6">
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
                onPress={handleAcceptToC}>
                Accept
              </Button>
            </XStack>
          ) : (
            <XStack
              p="$6"
              alignItems="center"
              justifyContent="center"
              gap="$2.5"
              flex={1}
              w="$full"
              onPress={handleScrollDown}>
              <Text>Scroll down</Text>
              <ChevronsDown size={16} />
            </XStack>
          )}
        </View>
      </YStack>
    </DegenArenaLayout>
  );
};
