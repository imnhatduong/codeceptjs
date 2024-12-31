import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ArrowLeftIcon = ({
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
      d="M8.5 15L1.5 8M1.5 8L8.5 1M1.5 8H15.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
