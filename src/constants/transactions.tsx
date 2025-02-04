import { ArrowRightLeft, ArrowDown, ArrowUp } from '@tamagui/lucide-icons';

export enum FILTER_TIME {
  ALL_TIME = 'all',
  LAST_7_DAYS = '7d',
  LAST_MONTH = '1m',
  LAST_3_MONTH = '3m',
  LAST_6_MONTH = '6m',
  LAST_YEAR = '1y',
  CUSTOM = 'custom',
}

export const TRANSACTION_FILTER_TIME = {
  [FILTER_TIME.ALL_TIME]: {
    label: 'All',
    value: FILTER_TIME.ALL_TIME,
  },
  [FILTER_TIME.LAST_7_DAYS]: {
    label: 'Last week',
    value: FILTER_TIME.LAST_7_DAYS,
  },
  [FILTER_TIME.LAST_MONTH]: {
    label: 'Last month',
    value: FILTER_TIME.LAST_MONTH,
  },
  [FILTER_TIME.LAST_3_MONTH]: {
    label: 'Last 3 months',
    value: FILTER_TIME.LAST_3_MONTH,
  },
  [FILTER_TIME.LAST_6_MONTH]: {
    label: 'Last 6 months',
    value: FILTER_TIME.LAST_6_MONTH,
  },
  [FILTER_TIME.LAST_YEAR]: {
    label: 'Last year',
    value: FILTER_TIME.LAST_YEAR,
  },
  [FILTER_TIME.CUSTOM]: {
    label: 'Custom date range',
    value: FILTER_TIME.CUSTOM,
  },
};

export const TRANSACTION_FILTER_TYPE = [
  {
    icon: 'All',
    value: 'All',
  },
  {
    icon: <ArrowRightLeft size={18} />,
    value: 'SWAP',
  },
  {
    icon: <ArrowDown size={18} />,
    value: 'DEPOSIT',
  },
  {
    icon: <ArrowUp size={18} />,
    value: 'TRANSFER',
  },
];
