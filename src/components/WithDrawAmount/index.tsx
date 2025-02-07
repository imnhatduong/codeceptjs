import { useCallback, useMemo, useState } from 'react';
import { XStack, YStack, Image, debounce, View } from 'tamagui';
import { Control, FieldValues, Path, useController } from 'react-hook-form';
import { PortfolioAsset } from '@defi-app/sdk/index';

// Components
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { Button } from '../Button';
import { InputField } from '../InputField';
import { ArrowUpDown, ChevronDown } from '@tamagui/lucide-icons';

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
  const [showUSD, setShowUSD] = useState(false);
  const [inputValue, setInputValue] = useState<string>('');
  const [cursorPosition, setCursorPosition] = useState<
    { start: number; end: number } | undefined
  >();

  const {
    field: { onChange, onBlur },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules: {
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

  const debouncedChangeInput = useMemo(
    () => (onAmountChange ? debounce(onAmountChange, 300) : null),
    [onAmountChange],
  );

  const handleAmountChange = useCallback(
    (value: string) => {
      const tokenAmount = showUSD
        ? Number(value) / (usdPrice ?? 0)
        : Number(value);

      setInputValue(value);
      onChange(tokenAmount.toString());
      debouncedChangeInput?.(tokenAmount.toString());
    },
    [debouncedChangeInput, onChange, showUSD, usdPrice],
  );

  const handleOpenSelectToken = () => {
    setIsSheetOpen(true);
  };

  const handleSelectToken = (token: string) => {
    const selectedOption = options?.find(item => item.id === token);
    if (token && selectedOption) {
      onAssetTokenChange(selectedOption);
    }

    setIsSheetOpen(false);
  };

  const hintValue = useMemo(() => {
    const parsed = parseFormattedFloat(inputValue);
    const showValue = showUSD ? parsed / usdPrice : parsed * usdPrice;

    if (!showValue) {
      return null;
    }

    return showUSD
      ? `${limitDecimals(showValue, 7)} ${selectedOption?.symbol}`
      : formatCurrency(showValue);
  }, [inputValue, usdPrice, showUSD, selectedOption?.symbol]);

  const handleToggleUSD = () => {
    const isShowUSD = !showUSD;
    const convertedInputValue = isShowUSD
      ? Number(inputValue) * (usdPrice ?? 0)
      : Number(inputValue) / (usdPrice ?? 0);

    setShowUSD(isShowUSD);
    setInputValue(
      Number.isNaN(convertedInputValue) ? '' : convertedInputValue.toString(),
    );
  };

  const handlePressBalance = useCallback(() => {
    const convertedInputValue = showUSD
      ? Number(selectedOption?.amount ?? 0) * (usdPrice ?? 0)
      : Number(selectedOption?.amount ?? 0);

    handleAmountChange(convertedInputValue.toString());
  }, [handleAmountChange, selectedOption?.amount, showUSD, usdPrice]);

  const handleBlur = () => {
    setCursorPosition({ start: 0, end: 0 });
    onBlur();
  };

  return (
    <YStack gap="$2">
      <XStack w="$full" justifyContent="space-between" alignItems="center">
        <Text>Amount</Text>
        <XStack gap="$1" onPress={handlePressBalance}>
          <Text opacity={0.8} size="small">
            Balance:
          </Text>
          <Text weight="medium" size="small">
            {formatQuantity(selectedOption?.amount)} {selectedOption?.symbol}
          </Text>
        </XStack>
      </XStack>

      <XStack
        width="$full"
        justifyContent="space-between"
        mt="$0.5"
        borderRadius="$3"
        borderWidth="$px"
        borderColor={error?.message ? '$red10' : '$borderPrimary'}
        bg={error?.message ? '$red30' : '$green50'}>
        <YStack py="$4" gap="$px" flex={1}>
          <InputField
            size="large"
            fontFamily="$heading"
            frameProps={{
              bg: 'transparent',
              bw: 0,
              w: '$full',
              paddingVertical: 0,
              height: '$6',
            }}
            numberOfLines={1}
            keyboardType="decimal-pad"
            inputMode="decimal"
            returnKeyType="done"
            maxHeight="$6"
            {...(showUSD && {
              prefix: '$',
            })}
            value={inputValue}
            onChangeText={handleAmountChange}
            selection={cursorPosition}
            onBlur={handleBlur}
            onFocus={() => setCursorPosition(undefined)}
          />
          <XStack opacity={0.8} alignItems="center" ml="$4">
            {hintValue ? (
              <>
                <Text size="small" weight="medium" variant="default">
                  {hintValue}
                </Text>
                <XStack>
                  <Button
                    variant="ghost"
                    fit
                    disabled={!selectedToken}
                    onPress={handleToggleUSD}
                    minHeight={0}>
                    <XStack alignItems="center" px="$2">
                      <ArrowUpDown size={14} />
                    </XStack>
                  </Button>
                </XStack>
              </>
            ) : (
              <View h="$5" />
            )}
          </XStack>
        </YStack>
        <XStack flexShrink={0} justifyContent="center" alignItems="center">
          <Button
            testID="select-token-button"
            fit
            variant="outline"
            bg="$green40"
            px="$4"
            mr="$4"
            borderRadius="$full"
            shadowColor="$shadowPrimary"
            shadowOffset={{ width: 0, height: 4 }}
            shadowOpacity={0.25}
            shadowRadius={4}
            elevationAndroid={4}
            startIcon={
              <Image src={selectedOption?.thumb} w="$5" h="$5" br="$full" />
            }
            endIcon={<ChevronDown size={20} />}
            textStyle={{ weight: 'medium' }}
            onPress={handleOpenSelectToken}>
            {selectedOption?.symbol}
          </Button>
        </XStack>
      </XStack>

      {error?.message && (
        <Text size="small" variant="error">
          {error?.message}
        </Text>
      )}

      {isSheetOpen && (
        <Sheet
          isOpen={isSheetOpen}
          label="Select Token"
          onOpenChange={setIsSheetOpen}
          snapPoints={[50]}>
          <YStack gap="$4">
            {options?.map(token => (
              <XStack
                testID="select-token-option"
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
