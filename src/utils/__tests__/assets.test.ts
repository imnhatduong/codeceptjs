import { sortByPopularAssetIds } from '../assets';
import { POPULAR_ASSET_IDS } from '@/constants';
import { AssetItem } from '@/interfaces';

describe('sortByPopularAssetIds', () => {
  const createAssetItem = (id: string, name: string): AssetItem => ({
    id,
    name,
    api_symbol: `${name.toLowerCase()}_api`,
    symbol: name.toLowerCase(),
    market_cap_rank: 1,
    thumb: `${name.toLowerCase()}_thumb`,
    large: `${name.toLowerCase()}_large`,
    publicNotice: '',
    additionalNotices: [],
  });

  test('returns an empty array when given an empty array', () => {
    expect(sortByPopularAssetIds([])).toEqual([]);
  });

  test('sorts an array containing only popular asset IDs', () => {
    const data: AssetItem[] = [
      createAssetItem(POPULAR_ASSET_IDS[1], 'Asset 2'),
      createAssetItem(POPULAR_ASSET_IDS[0], 'Asset 1'),
    ];
    const expected: AssetItem[] = [
      createAssetItem(POPULAR_ASSET_IDS[0], 'Asset 1'),
      createAssetItem(POPULAR_ASSET_IDS[1], 'Asset 2'),
    ];
    expect(sortByPopularAssetIds(data)).toEqual(expected);
  });

  test('returns the same array when no popular asset IDs are present', () => {
    const data: AssetItem[] = [
      createAssetItem('non-popular-1', 'Asset 1'),
      createAssetItem('non-popular-2', 'Asset 2'),
    ];
    expect(sortByPopularAssetIds(data)).toEqual(data);
  });

  test('sorts an array containing a mix of popular and non-popular asset IDs', () => {
    const data: AssetItem[] = [
      createAssetItem('non-popular-1', 'Asset 1'),
      createAssetItem(POPULAR_ASSET_IDS[1], 'Asset 2'),
      createAssetItem('non-popular-2', 'Asset 3'),
      createAssetItem(POPULAR_ASSET_IDS[0], 'Asset 4'),
    ];
    const expected: AssetItem[] = [
      createAssetItem(POPULAR_ASSET_IDS[0], 'Asset 4'),
      createAssetItem(POPULAR_ASSET_IDS[1], 'Asset 2'),
      createAssetItem('non-popular-1', 'Asset 1'),
      createAssetItem('non-popular-2', 'Asset 3'),
    ];
    expect(sortByPopularAssetIds(data)).toEqual(expected);
  });

  test('returns the same array when popular asset IDs are already sorted', () => {
    const data: AssetItem[] = [
      createAssetItem(POPULAR_ASSET_IDS[0], 'Asset 1'),
      createAssetItem(POPULAR_ASSET_IDS[1], 'Asset 2'),
    ];
    expect(sortByPopularAssetIds(data)).toEqual(data);
  });
});
