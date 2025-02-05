import { ReactNode } from 'react';
import { Platform } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView, ScrollViewProps, View } from 'tamagui';

export const MainLayout = ({
  children,
  contentContainerStyle = {},
  stickyFooter,
  ...props
}: ScrollViewProps & { stickyFooter?: ReactNode }) => {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={{ flexGrow: 1, flexShrink: 1 }}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}>
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        backgroundColor="$primary"
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          paddingTop: '$6',
          paddingBottom: insets.bottom + 24,
          ...(contentContainerStyle === 'unset' ? {} : contentContainerStyle),
        }}
        {...props}>
        {children}
      </ScrollView>

      {stickyFooter && (
        <View
          pos="absolute"
          bottom={0}
          left={0}
          right={0}
          px="$6"
          py="$4"
          bg="$primary"
          borderTopWidth="$px"
          borderTopColor="$borderPrimary">
          {stickyFooter}
        </View>
      )}
    </KeyboardAvoidingView>
  );
};
