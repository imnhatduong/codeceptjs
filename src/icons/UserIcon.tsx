import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const UserIcon = ({
  width = '$6',
  height = '$6',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 24 24"
    color={color}
    width={width}
    height={height}
    fill="none"
    {...rest}>
    <Path
      d="M19.5 21V19C19.5 17.9391 19.0786 16.9217 18.3284 16.1716C17.5783 15.4214 16.5609 15 15.5 15H9.5C8.43913 15 7.42172 15.4214 6.67157 16.1716C5.92143 16.9217 5.5 17.9391 5.5 19V21M16.5 7C16.5 9.20914 14.7091 11 12.5 11C10.2909 11 8.5 9.20914 8.5 7C8.5 4.79086 10.2909 3 12.5 3C14.7091 3 16.5 4.79086 16.5 7Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgFactory>
);
