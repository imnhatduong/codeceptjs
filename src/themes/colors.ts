const whitePallet = {
  white10: '#FFFFFF',
  white20: '#F7F8FA',
  white30: '#F4F8FB',
  white40: '#EDF2F8',
  white50: '#E4F2FB',
};

const blackPallet = {
  black10: '#000000',
  black20: '#333333',
  black30: '#666666',
  black40: '#999999',
  black50: '#CCCCCC',
};

export const colors = {
  primary: '#000F0B',
  secondary: '#FFFFFF',
  ...blackPallet,
  ...whitePallet,
} as const;
