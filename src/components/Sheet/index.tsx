import { ReactNode } from 'react';
import { LinearGradient } from '@tamagui/linear-gradient';
import { Sheet as SheetBase, XStack } from 'tamagui';

import { Button } from '../Button';
import { Text } from '../Text';
import { InputField } from '../InputField';

import { CloseIcon, MagnifyingGlassIcon } from '@/icons';

interface SheetProps {
  isOpen: boolean;
  label: string;
  children: ReactNode;
  searchPlaceholder?: string;
  helperText?: string;
  onOpenChange: (isOpen: boolean) => void;
  onSearch?: (search: string) => void;
}

export const Sheet = ({
  isOpen,
  label,
  children,
  searchPlaceholder,
  helperText,
  onOpenChange,
  onSearch,
}: SheetProps) => {
  const handleCloseSheet = () => {
    onOpenChange(false);
  };

  return (
    <SheetBase
      modal
      open={isOpen}
      dismissOnSnapToBottom
      animation="quicker"
      snapPoints={[80]}
      zIndex={1000000}
      onOpenChange={onOpenChange}>
      <SheetBase.Overlay
        animation="tooltip"
        enterStyle={{ opacity: 0 }}
        exitStyle={{ opacity: 0 }}
        backgroundColor="$backgroundOverlay"
        onPress={handleCloseSheet}
      />
      <SheetBase.Frame borderTopRightRadius="$8" borderTopLeftRadius="$8">
        <LinearGradient
          flex={1}
          p="$6"
          gap="$4"
          start={[0, 0]}
          end={[1, 1]}
          colors={['$green40', '$green60']}>
          <XStack w="$full" alignItems="center" justifyContent="space-between">
            <XStack w="$10" backgroundColor="transparent" />
            <Text weight="bold" size="large" textAlign="center">
              {label}
            </Text>
            <Button variant="ghost" fit={true} onPress={handleCloseSheet}>
              <CloseIcon />
            </Button>
          </XStack>

          {onSearch && (
            <InputField
              size="small"
              placeholder={searchPlaceholder}
              leftElement={<MagnifyingGlassIcon />}
              onChangeText={onSearch}
            />
          )}

          <SheetBase.ScrollView>{children}</SheetBase.ScrollView>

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
