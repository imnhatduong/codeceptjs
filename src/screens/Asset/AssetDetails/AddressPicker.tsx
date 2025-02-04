import { Popover, XStack, YStack } from 'tamagui';

import { Button, CopyButton, Text } from '@/components';
import { getChainName, getIconByChainId, truncateCode } from '@/utils';
import { ChevronDown } from '@tamagui/lucide-icons';

type AddressPickerProps = {
  addresses: { address: string; chainId: string }[];
};

export const AddressPicker = ({ addresses }: AddressPickerProps) => {
  const displayedChainId = addresses[0].chainId;
  const displayedAddress = addresses[0].address;

  return (
    <Popover placement="bottom-end">
      <XStack
        alignItems="center"
        borderRadius="$xl"
        overflow="hidden"
        gap="$px">
        <CopyButton
          h="$full"
          gap="$0"
          alignItems="center"
          p="$2"
          bg="$white70"
          value={displayedAddress}
          iconProps={{
            size: 12,
          }}>
          {getIconByChainId(Number(displayedChainId), '$4')}
          <Text size="tiny" ml="$2" mr="$1">
            {truncateCode(displayedAddress)}
          </Text>
        </CopyButton>
        <Popover.Trigger asChild>
          <Button
            fit
            p="$2"
            variant="secondary"
            minHeight="auto"
            borderRadius="$0"
            bg="$white70">
            <ChevronDown size={16} />
          </Button>
        </Popover.Trigger>
      </XStack>

      <Popover.Content
        bg="#192622"
        borderRadius="$xl"
        borderWidth="$px"
        borderColor="$borderPrimary"
        enterStyle={{ y: -10, opacity: 0 }}
        exitStyle={{ y: -10, opacity: 0 }}
        shadowColor="$shadowPrimary"
        shadowOffset={{ width: 0, height: 4 }}
        shadowOpacity={0.25}
        shadowRadius={4}
        elevationAndroid={4}
        animation={[
          'quick',
          {
            opacity: {
              overshootClamping: true,
            },
          },
        ]}>
        {addresses.map(({ chainId, address }, index) => (
          <CopyButton
            key={`${address}-${chainId}`}
            value={address}
            w={188}
            alignItems="center"
            justifyContent="space-between"
            px="$4"
            py="$3"
            {...(!!index && {
              borderTopWidth: '$px',
              borderTopColor: '$borderPrimary',
            })}
            iconProps={{
              size: 16,
              opacity: 0.8,
            }}>
            <XStack gap="$3" flex={1} alignItems="center">
              {getIconByChainId(Number(chainId), '$6')}
              <YStack>
                <Text size="tiny">{getChainName(chainId)}</Text>
                <Text size="tiny">{truncateCode(address)}</Text>
              </YStack>
            </XStack>
          </CopyButton>
        ))}
      </Popover.Content>
    </Popover>
  );
};
