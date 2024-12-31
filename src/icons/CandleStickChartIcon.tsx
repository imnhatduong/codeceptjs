import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const CandleStickChartIcon = ({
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
      d="M7.5 4.16667V7.5M7.5 12.5V14.1667M14.1667 2.5V4.16667M14.1667 10.8333V13.3333M2.5 2.5V17.5H17.5M6.66667 7.5H8.33333C8.79357 7.5 9.16667 7.8731 9.16667 8.33333V11.6667C9.16667 12.1269 8.79357 12.5 8.33333 12.5H6.66667C6.20643 12.5 5.83333 12.1269 5.83333 11.6667V8.33333C5.83333 7.8731 6.20643 7.5 6.66667 7.5ZM13.3333 4.16667H15C15.4602 4.16667 15.8333 4.53976 15.8333 5V10C15.8333 10.4602 15.4602 10.8333 15 10.8333H13.3333C12.8731 10.8333 12.5 10.4602 12.5 10V5C12.5 4.53976 12.8731 4.16667 13.3333 4.16667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
