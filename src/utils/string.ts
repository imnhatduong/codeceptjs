export const truncateCode = (
  code: string,
  startLength = 6,
  endLength = 4,
): string => {
  if (code.length <= startLength + endLength) {
    return code;
  }

  return `${code.slice(0, startLength)}...${code.slice(-endLength)}`;
};
