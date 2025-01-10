import { AssetDetail, SwapDetails } from '@/interfaces';

export const getReadOnlyValue = (swapDetail?: SwapDetails | null) => {
  const amount = swapDetail?.destinationAmountAfterFee || 0;
  return Number(amount) > 0 ? Number(amount).toFixed(6) : 0;
};

export const getHintValue = ({
  inputValue,
  readOnly,
  selectedToken,
  swapDetail,
}: {
  inputValue: string | number;
  readOnly: boolean;
  selectedToken?: AssetDetail;
  swapDetail?: SwapDetails | null;
}) => {
  if (readOnly && swapDetail) {
    return (
      (swapDetail.destinationAmountBeforeFeeUsd || 0) -
      (swapDetail.feeInUsd || 0)
    );
  }

  if (Number(inputValue) > 0) {
    return (
      (selectedToken?.marketData.currentPriceUsd || 0) * Number(inputValue)
    );
  }

  return 0;
};
