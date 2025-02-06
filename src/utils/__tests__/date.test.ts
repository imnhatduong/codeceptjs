import { convertDateOnly, generateDateRange } from '../date';
import { FILTER_TIME } from '@/constants';

describe('convertDateOnly', () => {
  it('should convert a date to YYYY-MM-DD format', () => {
    const date = new Date('2023-10-05T12:34:56Z');
    const result = convertDateOnly(date);
    expect(result).toBe('2023-10-05');
  });
});

describe('generateDateRange', () => {
  it('should generate date range for LAST_7_DAYS', () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const expectedStartDate = convertDateOnly(
      new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    );
    const result = generateDateRange(FILTER_TIME.LAST_7_DAYS, [null, null]);
    expect(result).toEqual({
      startDate: expectedStartDate,
      endDate: undefined,
    });
  });

  it('should generate date range for LAST_MONTH', () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    now.setMonth(now.getMonth() - 1);
    const result = generateDateRange(FILTER_TIME.LAST_MONTH, [null, null]);
    expect(result).toEqual({
      startDate: convertDateOnly(now),
      endDate: undefined,
    });
  });

  it('should generate date range for LAST_3_MONTH', () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    now.setMonth(now.getMonth() - 3);
    const result = generateDateRange(FILTER_TIME.LAST_3_MONTH, [null, null]);
    expect(result).toEqual({
      startDate: convertDateOnly(now),
      endDate: undefined,
    });
  });

  it('should generate date range for LAST_6_MONTH', () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    now.setMonth(now.getMonth() - 6);
    const result = generateDateRange(FILTER_TIME.LAST_6_MONTH, [null, null]);
    expect(result).toEqual({
      startDate: convertDateOnly(now),
      endDate: undefined,
    });
  });

  it('should generate date range for LAST_YEAR', () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    now.setFullYear(now.getFullYear() - 1);
    const result = generateDateRange(FILTER_TIME.LAST_YEAR, [null, null]);
    expect(result).toEqual({
      startDate: convertDateOnly(now),
      endDate: undefined,
    });
  });
});
