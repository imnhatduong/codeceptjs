import { parseFormattedFloat, removeNumberFormatting } from '../parsing';

describe('removeNumberFormatting', () => {
  it('should remove commas from a formatted number string', () => {
    const formattedNumber = '1,234,567.89';
    const result = removeNumberFormatting(formattedNumber);
    expect(result).toBe('1234567.89');
  });

  it('should return the same string if there are no commas', () => {
    const formattedNumber = '1234567.89';
    const result = removeNumberFormatting(formattedNumber);
    expect(result).toBe('1234567.89');
  });

  it('should handle an empty string', () => {
    const formattedNumber = '';
    const result = removeNumberFormatting(formattedNumber);
    expect(result).toBe('');
  });

  it('should handle a string with only commas', () => {
    const formattedNumber = ',,,';
    const result = removeNumberFormatting(formattedNumber);
    expect(result).toBe('');
  });
});

describe('parseFormattedFloat', () => {
  it('should parse a formatted number string to a float', () => {
    const formattedNumber = '1,234,567.89';
    const result = parseFormattedFloat(formattedNumber);
    expect(result).toBe(1234567.89);
  });

  it('should return 0 for an empty string', () => {
    const formattedNumber = '';
    const result = parseFormattedFloat(formattedNumber);
    expect(result).toBe(0);
  });

  it('should return 0 for a string with only commas', () => {
    const formattedNumber = ',,,';
    const result = parseFormattedFloat(formattedNumber);
    expect(result).toBe(0);
  });

  it('should parse a number string without commas to a float', () => {
    const formattedNumber = '1234567.89';
    const result = parseFormattedFloat(formattedNumber);
    expect(result).toBe(1234567.89);
  });

  it('should parse a number string with leading and trailing spaces', () => {
    const formattedNumber = '  1,234,567.89  ';
    const result = parseFormattedFloat(formattedNumber.trim());
    expect(result).toBe(1234567.89);
  });
});
