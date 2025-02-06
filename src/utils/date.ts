import { FILTER_TIME } from '@/constants';

// Convert to YYYY-MM-DD
export const convertDateOnly = (date: Date): string =>
  date.toISOString().split('T')[0];

export const generateDateRange = (
  duration: string,
  dateRange: [Date | null, Date | null],
) => {
  const now = new Date();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  switch (duration) {
    case FILTER_TIME.LAST_7_DAYS:
      return {
        startDate: convertDateOnly(
          new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000),
        ),
        endDate: undefined,
      };
    case FILTER_TIME.LAST_MONTH:
      today.setMonth(today.getMonth() - 1);
      return { startDate: convertDateOnly(today), endDate: undefined };
    case FILTER_TIME.LAST_3_MONTH:
      today.setMonth(today.getMonth() - 3);
      return { startDate: convertDateOnly(today), endDate: undefined };
    case FILTER_TIME.LAST_6_MONTH:
      today.setMonth(today.getMonth() - 6);
      return { startDate: convertDateOnly(today), endDate: undefined };
    case FILTER_TIME.LAST_YEAR:
      today.setFullYear(today.getFullYear() - 1);
      return { startDate: convertDateOnly(today), endDate: undefined };
    case FILTER_TIME.CUSTOM:
      return {
        startDate: dateRange[0] ? convertDateOnly(dateRange[0]) : undefined,
        endDate: dateRange[1] ? convertDateOnly(dateRange[1]) : undefined,
      };
    default:
      return { startDate: undefined, endDate: undefined };
  }
};
