import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ArrowDownWideIcon = ({
  width = '$4.5',
  height = '$4.5',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 18 18"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <Path
      d="M2.25 12L5.25 15M5.25 15L8.25 12M5.25 15V3M8.25 3H15.75M8.25 6H13.5M8.25 9H11.25"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
