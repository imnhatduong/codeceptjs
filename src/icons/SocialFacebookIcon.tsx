import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const SocialFacebookIcon = ({
  width = '$5',
  height = '$5',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory viewBox="0 0 20 20" width={width} height={height} {...rest}>
    <Path
      d="M20 10c0-5.523-4.477-10-10-10S0 4.477 0 10c0 4.992 3.656 9.129 8.438 9.879V12.89h-2.54V10h2.54V7.797c0-2.508 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.262c-1.242 0-1.629.77-1.629 1.563V10h2.774l-.445 2.89h-2.329v6.989C16.345 19.129 20 14.992 20 10Zm0 0"
      stroke="none"
      fillRule="nonzero"
      fill="#1877f2"
      fillOpacity={1}
    />
    <Path
      d="m13.89 12.89.446-2.89h-2.774V8.125c0-.793.387-1.563 1.63-1.563h1.261v-2.46s-1.144-.196-2.238-.196c-2.285 0-3.777 1.383-3.777 3.89V10h-2.54v2.89h2.54v6.989c1.035.16 2.09.16 3.124 0V12.89Zm0 0"
      stroke="none"
      fillRule="nonzero"
      fill="#ffffff"
      fillOpacity={1}
    />
  </SvgFactory>
);
