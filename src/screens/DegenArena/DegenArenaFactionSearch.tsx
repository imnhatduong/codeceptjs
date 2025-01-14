import { useState } from 'react';
import { debounce, Image, Spinner, XStack, YStack } from 'tamagui';
import { Search } from '@tamagui/lucide-icons';
import { FlashList } from '@shopify/flash-list';

// Component
import { BlurredContent, DegenRankLabel, InputField, Text } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { ChevronRightIcon, CloseIcon } from '@/icons';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaStackScreenProps, Faction } from '@/interfaces';

// API calls
import { useSearchFactions } from '@/apis';

// Utils
import { formatExperience } from '@/utils';

type DegenArenaFactionSearchScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION_SEARCH
>;

export const DegenArenaFactionSearchScreen = ({
  navigation,
}: DegenArenaFactionSearchScreenProps) => {
  const [query, setQuery] = useState('');
  const [value, setValue] = useState('');

  const debouncedSearch = debounce(setQuery, 500);
  const keyExtractor = ({ id }: Faction) => id;

  const { data = [], isPending } = useSearchFactions(query || '');

  const handleSelectToken = (_: string) => {
    navigation.navigate(SCREENS.DEGEN_ARENA_FACTION);
  };

  const handleChangeValue = (text: string) => {
    setValue(text);
    debouncedSearch(text);
  };

  const handleClearSearch = () => {
    setValue('');
  };

  const renderItem = ({
    item: { name, id, avatar, rank, experience },
    index,
  }: {
    item: Faction;
    index: number;
  }) => {
    const isFirstItem = index === 0;
    const isLastItem = index === data.length - 1;

    const handlePressTokenItem = () => {
      handleSelectToken(id);
    };

    return (
      <BlurredContent
        opacityBlur={1}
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
              source={{ uri: avatar }}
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
                  {name}
                </Text>
                <DegenRankLabel rank={rank} />
              </XStack>
              <Text size="tiny" opacity={0.8}>
                {formatExperience(experience)}
              </Text>
            </YStack>
          </XStack>
          <ChevronRightIcon width="$4.5" height="$4.5" color="$white10" />
        </XStack>
      </BlurredContent>
    );
  };

  return (
    <DegenArenaLayout>
      <YStack flex={1} justifyContent="space-between" p="$6" pt="$4">
        <YStack flex={1} gap="$6">
          <BlurredContent opacityBlur={1} borderRadius="$xl">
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
              rightElement={
                value !== '' ? (
                  <CloseIcon onPress={handleClearSearch} />
                ) : undefined
              }
              onChangeText={handleChangeValue}
            />
          </BlurredContent>

          {isPending ? (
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
