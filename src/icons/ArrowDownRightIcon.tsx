import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ArrowDownRightIcon = ({
  width = '$3.5',
  height = '$3.5',
  color = '$red10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 14 14"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <Path
      d="M4.08301 4.0835L9.91634 9.91683M9.91634 9.91683V4.0835M9.91634 9.91683H4.08301"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
