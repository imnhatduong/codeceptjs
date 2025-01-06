import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const LineChartIcon = ({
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
      d="M2.25 2.25V15.75H15.75M14.25 6.75L10.5 10.5L7.5 7.5L5.25 9.75"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
