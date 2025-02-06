import { truncateCode } from '../string';

describe('truncateCode', () => {
  it('should return the original code if its length is less than or equal to startLength + endLength', () => {
    expect(truncateCode('123456')).toBe('123456');
    expect(truncateCode('1234567890', 6, 4)).toBe('1234567890');
  });

  it('should truncate the code correctly when its length is greater than startLength + endLength', () => {
    expect(truncateCode('1234567890abcdef')).toBe('123456...cdef');
    expect(truncateCode('1234567890abcdef', 4, 4)).toBe('1234...cdef');
    expect(truncateCode('1234567890abcdef', 6, 2)).toBe('123456...ef');
  });

  it('should handle empty strings correctly', () => {
    expect(truncateCode('')).toBe('');
  });

  it('should handle custom startLength and endLength correctly', () => {
    expect(truncateCode('1234567890abcdef', 3, 3)).toBe('123...def');
    expect(truncateCode('1234567890abcdef', 2, 2)).toBe('12...ef');
  });
});
