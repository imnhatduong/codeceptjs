import { useState } from 'react';
import { Image, Spinner, useDebounceValue, XStack, YStack } from 'tamagui';
import { Search } from '@tamagui/lucide-icons';
import { FlashList } from '@shopify/flash-list';
import { Faction } from '@defi-app/sdk';

// Component
import { BlurredContent, DegenRankLabel, InputField, Text } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { ChevronRightIcon, CloseIcon } from '@/icons';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaFactionStackScreenProps } from '@/interfaces';

// APIs
import { useSearchFactions } from '@/apis/points';

// Utils
import { formatExperience } from '@/utils';
import { useDegenArenaAudio } from '@/hooks';

type DegenArenaFactionSearchScreenProps = DegenArenaFactionStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION_SEARCH
>;

export const DegenArenaFactionSearchScreen = ({
  navigation,
}: DegenArenaFactionSearchScreenProps) => {
  const [value, setValue] = useState('');

  const debouncedSearch = useDebounceValue(value, 500);
  const keyExtractor = ({ factionId }: Faction) => factionId;

  const { data = [], isLoading: isLoadingFactions } = useSearchFactions(
    debouncedSearch || '',
  );

  const handleSelectFaction = ({
    factionId,
    factionName,
    image,
    ranking,
    totalPoints,
    numberOfDegens,
    ownerXLink,
  }: Faction) => {
    navigation.navigate(SCREENS.DEGEN_ARENA_FACTION, {
      factionId,
      factionName,
      image,
      ranking,
      totalPoints,
      numberOfDegens,
      ownerXLink,
    });
  };

  const { isPlaying, togglePlayPause } = useDegenArenaAudio(
    require('@/assets/audios/degen-arena.mp3'),
  );

  const handleChangeValue = (text: string) => {
    setValue(text);
  };

  const handleClearSearch = () => {
    setValue('');
  };

  const renderItem = ({ item, index }: { item: Faction; index: number }) => {
    const { factionName, image, ranking, totalPoints } = item;
    const isFirstItem = index === 0;
    const isLastItem = index === data.length - 1;

    const handlePressTokenItem = () => {
      handleSelectFaction(item);
    };

    return (
      <BlurredContent
        opacityBlur={0.5}
        {...(isFirstItem && {
          borderTopLeftRadius: '$xl',
          borderTopRightRadius: '$xl',
        })}
        {...(isLastItem && {
          borderBottomLeftRadius: '$xl',
          borderBottomRightRadius: '$xl',
        })}>
        <XStack
          backgroundColor="$backgroundSecondary"
          p="$4"
          alignItems="center"
          justifyContent="space-between"
          onPress={handlePressTokenItem}
          borderWidth="$px"
          borderColor="$white60"
          {...(!isFirstItem && {
            borderTopWidth: 0,
          })}>
          <XStack flex={1} gap="$4" alignItems="center">
            <Image
              source={{ uri: image }}
              w="$10"
              h="$10"
              borderRadius="$full"
            />
            <YStack flex={1} gap="$1" justifyContent="space-between">
              <XStack alignItems="center" gap="$2">
                <Text
                  weight="medium"
                  size="medium"
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {factionName}
                </Text>
                <DegenRankLabel rank={ranking} />
              </XStack>
              <Text size="tiny" opacity={0.8}>
                {formatExperience(totalPoints)}
              </Text>
            </YStack>
          </XStack>
          <ChevronRightIcon width="$4.5" height="$4.5" color="$white10" />
        </XStack>
      </BlurredContent>
    );
  };

  return (
    <DegenArenaLayout isPlaying={isPlaying} onTogglePlayPause={togglePlayPause}>
      <YStack flex={1} justifyContent="space-between" p="$6" pt="$4">
        <YStack flex={1} gap="$6">
          <BlurredContent opacityBlur={0.5} borderRadius="$xl">
            <InputField
              frameProps={{
                backgroundColor: '$backgroundSecondary',
                borderWidth: '$px',
                borderColor: '$white60',
              }}
              size="small"
              placeholder="Search factions..."
              value={value}
              leftElement={<Search />}
              {...(value && {
                rightElement: <CloseIcon onPress={handleClearSearch} />,
              })}
              onChangeText={handleChangeValue}
            />
          </BlurredContent>

          {isLoadingFactions ? (
            <Spinner />
          ) : (
            <FlashList
              data={data}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              estimatedItemSize={40}
            />
          )}
        </YStack>
      </YStack>
    </DegenArenaLayout>
  );
};
