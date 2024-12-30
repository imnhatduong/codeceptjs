import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ChevronRightIcon = ({
  width = '$4.5',
  height = '$4.5',
  color = '$black30',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 18 18"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <Path
      fill="currentColor"
      d="M15.713 12 9.702 5.99 8.288 7.404l4.6 4.6-4.6 4.593 1.414 1.414L15.713 12Z"
    />
  </SvgFactory>
);
