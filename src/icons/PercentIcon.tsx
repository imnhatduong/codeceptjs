import {
  Path,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient,
} from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const PercentIcon = ({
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
      fill="url(#paint0_radial_20049_54905)"
      fillOpacity="0.15"
    />
    <Path
      d="M25.25 14.75L14.75 25.25M17.75 15.875C17.75 16.9105 16.9105 17.75 15.875 17.75C14.8395 17.75 14 16.9105 14 15.875C14 14.8395 14.8395 14 15.875 14C16.9105 14 17.75 14.8395 17.75 15.875ZM26 24.125C26 25.1605 25.1605 26 24.125 26C23.0895 26 22.25 25.1605 22.25 24.125C22.25 23.0895 23.0895 22.25 24.125 22.25C25.1605 22.25 26 23.0895 26 24.125Z"
      stroke="url(#paint1_linear_20049_54905)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <Defs>
      <RadialGradient
        id="paint0_radial_20049_54905"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(20 10.3125) rotate(-90) scale(31.25)">
        <Stop stopColor="#9E55DD" />
        <Stop offset="1" stopColor="#E2D070" stopOpacity="0" />
      </RadialGradient>
      <LinearGradient
        id="paint1_linear_20049_54905"
        x1="4"
        y1="5.60001"
        x2="32.6409"
        y2="37.4232"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#9E55DD" />
        <Stop offset="1" stopColor="#E2D070" />
      </LinearGradient>
    </Defs>
  </SvgFactory>
);
