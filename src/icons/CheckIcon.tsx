import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const CheckIcon = ({
  width = '$5',
  height = '$5',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 20 20"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <Path
      d="M16.6673 5L7.50065 14.1667L3.33398 10"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
