import { ReactNode } from 'react';
import { Platform } from 'react-native';
import {
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
} from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView, ScrollViewProps, View } from 'tamagui';

export const MainLayout = ({
  children,
  contentContainerStyle = {},
  stickyFooter,
  ...props
}: ScrollViewProps & {
  stickyFooter?: ReactNode;
}) => {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={{ flexGrow: 1 }}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}>
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}>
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
      </KeyboardAwareScrollView>
      {stickyFooter && (
        <View
          flexShrink={0}
          px="$6"
          pt="$4"
          pb={insets.bottom + 24}
          bg="$primary"
          borderTopWidth="$px"
          borderTopColor="$borderPrimary">
          {stickyFooter}
        </View>
      )}
    </KeyboardAvoidingView>
  );
};
