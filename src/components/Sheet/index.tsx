import { ReactNode, useEffect } from 'react';
import { LinearGradient } from '@tamagui/linear-gradient';
import {
  Sheet as SheetBase,
  SheetProps as SheetBaseProps,
  StackProps,
  XStack,
} from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '../Button';
import { Text } from '../Text';
import { InputField } from '../InputField';
import { Search, X } from '@tamagui/lucide-icons';
import { Keyboard } from 'react-native';

interface SheetProps extends SheetBaseProps {
  isOpen: boolean;
  label?: string;
  children: ReactNode;
  searchPlaceholder?: string;
  helperText?: string;
  hasHandle?: boolean;
  sheetStyle?: StackProps;
  onOpenChange: (isOpen: boolean) => void;
  onSearch?: (search: string) => void;
}

export const Sheet = ({
  isOpen,
  label,
  children,
  searchPlaceholder,
  helperText,
  hasHandle,
  sheetStyle,
  onOpenChange,
  onSearch,
  ...props
}: SheetProps) => {
  const insets = useSafeAreaInsets();

  const handleCloseSheet = () => {
    onOpenChange(false);
  };

  useEffect(() => {
    Keyboard.dismiss();
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <SheetBase
      modal
      moveOnKeyboardChange
      open
      dismissOnSnapToBottom
      animation="quicker"
      snapPoints={[80]}
      zIndex={1000000}
      onOpenChange={onOpenChange}
      {...props}>
      <SheetBase.Overlay
        testID="sheet-overlay"
        animation="tooltip"
        enterStyle={{ opacity: 0 }}
        exitStyle={{ opacity: 0 }}
        backgroundColor="$backgroundOverlay"
        onPress={handleCloseSheet}
      />
      {hasHandle && (
        <SheetBase.Handle
          top="$7"
          width={120}
          height="$1.5"
          alignSelf="center"
          backgroundColor="$green90"
        />
      )}

      <SheetBase.Frame
        borderTopRightRadius="$8"
        borderTopLeftRadius="$8"
        pb={insets.bottom}>
        <LinearGradient
          flex={1}
          p="$6"
          gap="$4"
          start={[0, 0]}
          end={[1, 1]}
          colors={['$green40', '$green60']}
          {...sheetStyle}>
          {label && (
            <XStack
              w="$full"
              alignItems="center"
              justifyContent="space-between">
              <XStack w="$10" backgroundColor="transparent" />
              <Text weight="bold" size="large" textAlign="center">
                {label}
              </Text>
              <Button variant="ghost" fit={true} onPress={handleCloseSheet}>
                <X size={24} />
              </Button>
            </XStack>
          )}

          {onSearch && (
            <InputField
              size="small"
              placeholder={searchPlaceholder}
              leftElement={<Search />}
              onChangeText={onSearch}
            />
          )}

          <SheetBase.ScrollView
            bounces={false}
            showsVerticalScrollIndicator={false}>
            {children}
          </SheetBase.ScrollView>

          {helperText && (
            <Text size="tiny" textAlign="center" opacity={0.5}>
              {helperText}
            </Text>
          )}
        </LinearGradient>
      </SheetBase.Frame>
    </SheetBase>
  );
};
