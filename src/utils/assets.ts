import { POPULAR_ASSET_IDS } from '@/constants';
import { AssetItem } from '@/interfaces';

export const sortByPopularAssetIds = (data: AssetItem[]) => [
  ...data
    .filter(item => POPULAR_ASSET_IDS.includes(item.id))
    .sort((arg1, arg2) => {
      const a1Index = POPULAR_ASSET_IDS.indexOf(arg1.id);
      const a2Index = POPULAR_ASSET_IDS.indexOf(arg2.id);
      if (a1Index < a2Index) {
        return -1;
      }
      if (a1Index > a2Index) {
        return 1;
      }
      return 0;
    }),
  ...data.filter(item => !POPULAR_ASSET_IDS.includes(item.id)),
];
