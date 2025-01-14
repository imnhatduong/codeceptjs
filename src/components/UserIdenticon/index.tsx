import { blo } from 'blo';
import { Address } from 'viem';
import { View } from 'tamagui';
import { SvgXml } from 'react-native-svg';

interface UserIdenticonProps {
  username?: string;
  size?: number;
}

export const UserIdenticon = ({ username, size = 20 }: UserIdenticonProps) => {
  const formattedUsername = (
    username?.startsWith('0x') ? username : `0x${username}`
  ) as Address;

  return (
    <View w={size} h={size} br="$full" overflow="hidden" bg="$black60">
      <SvgXml
        xml={atob(
          blo(formattedUsername, size).replace(
            'data:image/svg+xml;base64,',
            '',
          ),
        )}
        width={size}
        height={size}
      />
    </View>
  );
};
