import { FILTER_TIME } from '@/constants';

export const generateDateRange = (
  duration: string,
  dateRange: [Date | null, Date | null],
) => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  // Convert to YYYY-MM-DD
  const toDateOnly = (date: Date): string => date.toISOString().split('T')[0];

  switch (duration) {
    case FILTER_TIME.LAST_7_DAYS:
      return {
        startDate: toDateOnly(
          new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
        ),
        endDate: undefined,
      };
    case FILTER_TIME.LAST_MONTH:
      now.setMonth(now.getMonth() - 1);
      return { startDate: toDateOnly(now), endDate: undefined };
    case FILTER_TIME.LAST_3_MONTH:
      now.setMonth(now.getMonth() - 3);
      return { startDate: toDateOnly(now), endDate: undefined };
    case FILTER_TIME.LAST_6_MONTH:
      now.setMonth(now.getMonth() - 6);
      return { startDate: toDateOnly(now), endDate: undefined };
    case FILTER_TIME.LAST_YEAR:
      now.setFullYear(now.getFullYear() - 1);
      return { startDate: toDateOnly(now), endDate: undefined };
    case FILTER_TIME.CUSTOM:
      return {
        startDate: dateRange[0] ? toDateOnly(dateRange[0]) : undefined,
        endDate: dateRange[1] ? toDateOnly(dateRange[1]) : undefined,
      };
    default:
      return { startDate: undefined, endDate: undefined };
  }
};
