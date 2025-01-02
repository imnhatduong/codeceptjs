import { PortfolioAssetItem } from './PortfolioAssetItem';
import { FlashList } from '@shopify/flash-list';
import { Portfolio } from '@/interfaces';

interface PortfolioAssetListProps {
  portfolio: Portfolio;
}

export const PortfolioAssetList = ({ portfolio }: PortfolioAssetListProps) => {
  return (
    <FlashList
      data={portfolio.assets}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <PortfolioAssetItem {...item} onPress={() => ({})} />
      )}
      style={{ flex: 1 }}
      estimatedItemSize={103}
    />
  );
};
