import { KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView, ScrollViewProps } from 'tamagui';

export const MainLayout = ({
  children,
  contentContainerStyle = {},
  ...props
}: ScrollViewProps) => {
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
    </KeyboardAvoidingView>
  );
};
