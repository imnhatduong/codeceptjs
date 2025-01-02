import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ArrowUpRightIcon = ({
  width = '$4',
  height = '$4',
  color = '$green10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 16 16"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <Path
      d="M4.66699 11.3332L11.3337 4.6665"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M4.66699 4.6665H11.3337V11.3332"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
