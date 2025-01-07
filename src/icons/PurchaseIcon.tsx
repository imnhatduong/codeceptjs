import {
  Path,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient,
} from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const PurchaseIcon = ({
  width = '$10',
  height = '$10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory viewBox="0 0 40 40" width={width} height={height} {...rest}>
    <Path
      d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z"
      fill="white"
      fillOpacity="0.05"
    />
    <Path
      d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z"
      fill="url(#paint0_radial_20049_54896)"
      fillOpacity="0.15"
    />
    <Path
      d="M20 12.5V27.5M23.75 14.75H18.125C17.4288 14.75 16.7611 15.0266 16.2688 15.5188C15.7766 16.0111 15.5 16.6788 15.5 17.375C15.5 18.0712 15.7766 18.7389 16.2688 19.2312C16.7611 19.7234 17.4288 20 18.125 20H21.875C22.5712 20 23.2389 20.2766 23.7312 20.7688C24.2234 21.2611 24.5 21.9288 24.5 22.625C24.5 23.3212 24.2234 23.9889 23.7312 24.4812C23.2389 24.9734 22.5712 25.25 21.875 25.25H15.5"
      stroke="url(#paint1_linear_20049_54896)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <Defs>
      <RadialGradient
        id="paint0_radial_20049_54896"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(20 10.3125) rotate(-90) scale(31.25)">
        <Stop stopColor="#D5E270" />
        <Stop offset="1" stopColor="#E28470" stopOpacity="0" />
      </RadialGradient>
      <LinearGradient
        id="paint1_linear_20049_54896"
        x1="8"
        y1="2.00001"
        x2="41.2308"
        y2="24.1539"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#D5E270" />
        <Stop offset="1" stopColor="#E28470" />
      </LinearGradient>
    </Defs>
  </SvgFactory>
);
