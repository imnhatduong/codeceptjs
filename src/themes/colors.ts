const whitePallet = {
  white10: '#FFFFFF',
  white20: '#F7F8FA',
  white30: '#F4F8FB',
  white40: '#EDF2F8',
  white50: '#E4F2FB',
  white55: '#CCCFCE',
  white60: '#FFFFFF1A',
  white70: '#FFFFFF0D',
  white80: '#ffffff06',
};

const blackPallet = {
  black10: '#1A1A1A',
  black20: '#333333',
  black30: '#666666',
  black40: '#999999',
  black50: '#CCCCCC',
  black60: '#404040',
  blackTranslucent: 'rgba(0, 0, 0, 0.502)',
};

const greenPallet = {
  green: '#40BF94',
  green10: '#12A594',
  green15: '#22AB94',
  green20: '#20604A',
  green25: '#142E26',
  green30: '#143D25',
  green35: '#25312D',
  green40: '#052419',
  green50: '#041B13',
  green60: '#081712',
  green70: '#172B24',
  green80: '#0D1A16',
  green85: '#788781',
  green90: '#AEBCB0',
};

const redPallet = {
  red10: '#FF5757',
  red15: '#BF4040',
  red20: '#D65C60',
  red25: '#BF404026',
  red30: '#321815',
};

const orangePallet = {
  orange10: '#A05920',
  orange20: '#FFAE31',
  orange30: '#DE7427',
  orange40: '#322D18',
};

const bluePallet = {
  blue10: '#627EEA',
};

export const colors = {
  primary: '#000F0B',
  secondary: '#FFFFFF',
  ...blackPallet,
  ...whitePallet,
  ...greenPallet,
  ...redPallet,
  ...orangePallet,
  ...bluePallet,
} as const;
