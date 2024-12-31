import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ArenaIcon = ({
  width = '$6',
  height = '$6',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 24 24"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <Path
      d="M15 17.5L3.5 6V3H6.5L18 14.5M13.5 19L19.5 13M16.5 16L20.5 20M19.5 21L21.5 19M15 6.5L18.5 3H21.5V6L18 9.5M5.5 14L9.5 18M7.5 17L4.5 20M3.5 19L5.5 21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
