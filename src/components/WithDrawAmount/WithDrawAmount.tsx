import { useMemo, useState } from 'react';
import { XStack, YStack, Image } from 'tamagui';
import { Control, FieldValues, Path, useController } from 'react-hook-form';
import { PortfolioAsset } from '@defi-app/sdk/index';
import { Keyboard } from 'react-native';

// Components
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { Button } from '../Button';
import { InputField } from '../InputField';
import { ChevronDownIcon } from '@/icons';

// Constants
import { MINIMUM_SWAP_AMOUNT_USD } from '@/constants';

// Utils
import {
  formatCurrency,
  formatQuantity,
  limitDecimals,
  parseFormattedFloat,
} from '@/utils';

interface WithDrawAmountProps<T extends FieldValues, K extends Path<T>> {
  selectedToken?: string;
  options: PortfolioAsset[];
  control: Control<T>;
  name: K;
  usdPrice: number;
  onAmountChange?: (value: string) => void;
  onAssetTokenChange: (asset: PortfolioAsset) => void;
}

export const WithDrawAmount = <T extends FieldValues, K extends Path<T>>({
  selectedToken,
  options,
  onAmountChange,
  onAssetTokenChange,
  control,
  name,
  usdPrice,
}: WithDrawAmountProps<T, K>) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const selectedOption = options?.find(token => token.id === selectedToken);

  const {
    field: { onChange, onBlur, value },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules: {
      required: 'Amount is required',
      validate: value => {
        const parsed = parseFormattedFloat(value);
        const usdValue = parsed * usdPrice;
        const minWithdrawAmount = (MINIMUM_SWAP_AMOUNT_USD / usdPrice) * 1.001; // Buffer amount to ensure it is above the minimum

        if (parsed <= 0) return 'Amount must be greater than 0';
        if (Number.isNaN(parsed)) return 'Invalid amount';
        if (parsed > Number(selectedOption?.amount))
          return 'Insufficient balance';
        if (usdValue < MINIMUM_SWAP_AMOUNT_USD) {
          return `Minimum amount to withdraw is $${MINIMUM_SWAP_AMOUNT_USD} or ${limitDecimals(String(minWithdrawAmount), 6)} ${selectedOption?.symbol}`;
        }
      },
    },
  });

  const handleAmountChange = (value: string) => {
    onChange(value);
    onAmountChange?.(value);
  };

  const handleOpenSelectToken = () => {
    setIsSheetOpen(true);
    Keyboard.dismiss();
  };

  const handleSelectToken = (token: string) => {
    const selectedOption = options?.find(item => item.id === token);
    if (token && selectedOption) {
      onAssetTokenChange(selectedOption);
    }

    setIsSheetOpen(false);
  };

  const hintValue = useMemo(() => {
    const parsed = parseFormattedFloat(value);
    const usdValue = parsed * usdPrice;

    if (!usdValue) {
      return '-';
    }

    return formatCurrency(usdValue);
  }, [value, usdPrice]);

  return (
    <YStack gap="$2">
      <XStack w="$full" justifyContent="space-between">
        <Text>Amount</Text>
        <XStack gap="$1">
          <Text opacity={0.8} size="small">
            Balance:
          </Text>
          <Text weight="medium" size="small">
            {formatQuantity(selectedOption?.amount)} {selectedOption?.symbol}
          </Text>
        </XStack>
      </XStack>

      <InputField
        size="large"
        hintText={hintValue}
        hintTextProps={{
          weight: 'medium',
          variant: 'default',
          opacity: 0.8,
        }}
        keyboardType="decimal-pad"
        inputMode="decimal"
        returnKeyType="done"
        onChangeText={handleAmountChange}
        onBlur={onBlur}
        errorMessage={error?.message}
        rightElement={
          <Button
            fit
            variant="outline"
            bg="$green40"
            px="$4"
            borderRadius="$full"
            shadowColor="$shadowPrimary"
            shadowOffset={{ width: 0, height: 4 }}
            shadowOpacity={0.25}
            shadowRadius={4}
            elevationAndroid={4}
            startIcon={
              <Image src={selectedOption?.thumb} w="$5" h="$5" br="$full" />
            }
            endIcon={<ChevronDownIcon color="$white10" />}
            textStyle={{ weight: 'medium' }}
            onPress={handleOpenSelectToken}>
            {selectedOption?.symbol}
          </Button>
        }
      />

      {isSheetOpen && (
        <Sheet
          isOpen={isSheetOpen}
          label="Select Token"
          onOpenChange={setIsSheetOpen}
          snapPoints={[50]}>
          <YStack gap="$4">
            {options?.map(token => (
              <XStack
                key={token.id}
                alignItems="center"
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
                onPress={() => handleSelectToken(token.id)}>
                <Image src={token?.thumb} w="$5" h="$5" br="$full" />
                <Text>{token?.name}</Text>
              </XStack>
            ))}
          </YStack>
        </Sheet>
      )}
    </YStack>
  );
};
