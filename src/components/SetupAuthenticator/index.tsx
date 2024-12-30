import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';

// Utils
import { truncateCode } from '@/utils';

// Components
import { YStack, XStack } from 'tamagui';
import { Button } from '../Button';
import { Text } from '../Text';

// Icons
import { CopyIcon } from '@/icons';

type Props = {
  secret: string;
  uri: string;
  onPressContinue: () => void;
};

export const SetupAuthenticator = ({ secret, uri, onPressContinue }: Props) => {
  const truncatedCode = truncateCode(secret);

  const handleCopyToClipboard = async () => {
    await Clipboard.setStringAsync(secret);
  };

  return (
    <YStack flex={1} flexBasis={0} justifyContent="space-between" px="$6">
      <YStack gap="$2">
        <Text size="extraLarge" weight="bold">
          Set up authenticator
        </Text>
        <Text size="small" opacity={0.8}>
          Scan the QR code or copy and paste the key into your authenticator
          app.
        </Text>
        <YStack
          alignItems="center"
          justifyContent="center"
          width="$full"
          pt="$8"
          br="$4"
          bw="$px"
          borderColor="$green70"
          bg="$green80"
          mt="$4">
          <QRCode size={200} value={uri} />
          <XStack
            justifyContent="space-between"
            alignItems="center"
            width="100%"
            btw="$px"
            mt="$8"
            px="$4"
            py="$3"
            borderColor="$green70">
            <Text size="small" opacity={0.8}>
              {truncatedCode}
            </Text>
            <XStack
              alignItems="center"
              gap="$2"
              pressStyle={{
                backgroundColor: '$green70',
                opacity: 0.5,
              }}
              onPress={handleCopyToClipboard}>
              <Text size="small" weight="bold">
                Copy
              </Text>
              <CopyIcon mt="$2" />
            </XStack>
          </XStack>
        </YStack>
      </YStack>
      <YStack>
        <Button onPress={onPressContinue}>Continue</Button>
      </YStack>
    </YStack>
  );
};
