import { ArrowShortDownIcon, ArrowShortUpIcon, ArrowUpDownIcon } from '@/icons';
import { XStack } from 'tamagui';

interface AssetDetailBottomActionProps {
  onPressDeposit: () => void;
  onPressSwap: () => void;
  onPressWithdraw: () => void;
}

export const AssetDetailBottomAction = ({
  onPressDeposit,
  onPressSwap,
  onPressWithdraw,
}: AssetDetailBottomActionProps) => {
  const bottomActions = [
    {
      label: 'Deposit',
      icon: <ArrowShortDownIcon />,
      onPress: onPressDeposit,
    },
    {
      label: 'Swap',
      icon: <ArrowUpDownIcon />,
      onPress: onPressSwap,
    },
    {
      label: 'Withdraw',
      icon: <ArrowShortUpIcon />,
      onPress: onPressWithdraw,
    },
  ];

  return (
    <XStack gap="$0.5" borderRadius="$2xl" overflow="hidden">
      {bottomActions.map(({ label, icon, onPress }) => (
        <XStack
          key={label}
          p="$4"
          flex={1}
          alignItems="center"
          justifyContent="center"
          bg="$white70"
          pressStyle={{
            bg: '$white60',
          }}
          onPress={onPress}>
          {icon}
        </XStack>
      ))}
    </XStack>
  );
};
