import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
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
      enabled={false}
      style={{ flexGrow: 1 }}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={insets.bottom + 50}>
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
          pt="$4"
          pb={insets.bottom + 16}
          bg="$primary"
          borderTopWidth="$px"
          borderTopColor="$borderPrimary">
          {stickyFooter}
        </View>
      )}
    </KeyboardAvoidingView>
  );
};
