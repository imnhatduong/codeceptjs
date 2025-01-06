import { PortfolioAssetItem } from './PortfolioAssetItem';
import { FlashList } from '@shopify/flash-list';
import { Portfolio } from '@/interfaces';

interface PortfolioAssetListProps {
  portfolio: Portfolio;
  isShowMarketValue: boolean;
}

export const PortfolioAssetList = ({
  portfolio,
  isShowMarketValue,
}: PortfolioAssetListProps) => {
  return (
    <FlashList
      data={portfolio.assets}
      extraData={{ isShowMarketValue }}
      keyExtractor={item => item.id}
      renderItem={({
        item: {
          name,
          thumb,
          symbol,
          usd_24h_change: usd24hChange,
          price,
          amount,
          usd_amount,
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
          usdAmount={usd_amount}
          onPress={() => ({})} // TODO: will navigate to asset detail
        />
      )}
      estimatedItemSize={103}
    />
  );
};
