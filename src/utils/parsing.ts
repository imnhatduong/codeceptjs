/**
 * Parse a formatted float value from a masked input (it removes commas).
 * If the value is empty, it returns 0.
 */
export const parseFormattedFloat = (value: string) => {
  return Number.parseFloat(removeNumberFormatting(value) || '0');
};

export const removeNumberFormatting = (value: string) => {
  // eslint-disable-next-line unicorn/prefer-string-replace-all
  return value.replace(/,/g, '');
};
