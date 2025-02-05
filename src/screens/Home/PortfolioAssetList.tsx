import { PortfolioAssetItem } from './PortfolioAssetItem';
import { FlashList } from '@shopify/flash-list';
import { Portfolio } from '@/interfaces';

interface PortfolioAssetListProps {
  portfolio: Portfolio;
  isShowMarketValue: boolean;
  onPressAsset: (id: string) => void;
}

export const PortfolioAssetList = ({
  portfolio,
  isShowMarketValue,
  onPressAsset,
}: PortfolioAssetListProps) => {
  return (
    <FlashList
      bounces={false}
      data={portfolio.assets}
      extraData={{ isShowMarketValue }}
      keyExtractor={item => item.id}
      renderItem={({
        item: {
          id,
          name,
          thumb,
          symbol,
          usd_24h_change: usd24hChange,
          price,
          amount,
          usd_amount: usdAmount,
        },
        extraData,
      }) => (
        <PortfolioAssetItem
          isShowMarketValue={extraData.isShowMarketValue}
          name={name}
          thumb={thumb}
          symbol={symbol}
          usd24hChange={usd24hChange}
          price={price}
          amount={amount}
          usdAmount={usdAmount}
          onPress={() => onPressAsset(id)}
        />
      )}
      estimatedItemSize={103}
    />
  );
};
