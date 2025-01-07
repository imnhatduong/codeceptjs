import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ArrowUpDownIcon = ({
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
      d="M2.5 13.833L5.83333 17.1663M5.83333 17.1663L9.16667 13.833M5.83333 17.1663V3.83301M17.5 7.16634L14.1667 3.83301M14.1667 3.83301L10.8333 7.16634M14.1667 3.83301V17.1663"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
