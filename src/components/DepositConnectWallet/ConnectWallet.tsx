import { useState } from 'react';
import { DEFAULT_EXTERNAL_WALLETS } from '@/constants';
import { XStack, YStack } from 'tamagui';
import { Button } from '../Button';
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { Wallet } from '@tamagui/lucide-icons';
import { colors } from '@/themes/colors';

interface ConnectWalletProps {
  onConnectWallet: () => void;
}

export const ConnectWallet = ({ onConnectWallet }: ConnectWalletProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleOpenSheet = () => {
    setIsSheetOpen(true);
  };

  const handleConnectWallet = () => {
    onConnectWallet();
    setIsSheetOpen(false);
  };

  return (
    <>
      <Button
        testID="connect-wallet"
        startIcon={<Wallet size={18} color={colors.black10} />}
        onPress={handleOpenSheet}>
        Deposit from your wallet
      </Button>
      <Sheet
        isOpen={isSheetOpen}
        label="Connect Wallet"
        searchPlaceholder="Search through 312 wallets..."
        helperText="By connecting a wallet, you agree to Defi.app&#39;s Terms of Service and consent to its Privacy Policy"
        onOpenChange={setIsSheetOpen}
        onSearch={() => {}}>
        <YStack gap="$4">
          {DEFAULT_EXTERNAL_WALLETS.map(({ label, icon }) => (
            <XStack
              key={label}
              px="$4"
              py="$3.5"
              gap="$3"
              bg="$green40"
              borderWidth="$px"
              borderColor="$borderPrimary"
              borderRadius="$xl"
              shadowColor="$shadowPrimary"
              shadowOffset={{ width: 0, height: 4 }}
              shadowOpacity={0.25}
              shadowRadius={4}
              elevationAndroid={4}
              pressStyle={{ bg: '$green50' }}
              onPress={handleConnectWallet}>
              {icon}
              <Text>{label}</Text>
            </XStack>
          ))}
        </YStack>
      </Sheet>
    </>
  );
};
