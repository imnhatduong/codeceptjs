import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GetProps, YStack } from 'tamagui';

type MainLayoutProps = GetProps<typeof YStack>;

export const MainLayout = ({ children, ...props }: MainLayoutProps) => {
  const insets = useSafeAreaInsets();

  return (
    <YStack
      alignItems="center"
      backgroundColor="$primary"
      flex={1}
      paddingBottom={insets.bottom + 24}
      paddingTop="$6"
      {...props}>
      {children}
    </YStack>
  );
};
