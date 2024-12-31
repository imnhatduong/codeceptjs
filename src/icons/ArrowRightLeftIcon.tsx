import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const ArrowRightLeftIcon = ({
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
      d="M13.333 2.5L16.6663 5.83333M16.6663 5.83333L13.333 9.16667M16.6663 5.83333H3.33301M6.66634 17.5L3.33301 14.1667M3.33301 14.1667L6.66634 10.8333M3.33301 14.1667H16.6663"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
