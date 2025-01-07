import {
  Path,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient,
  G,
  ClipPath,
  Rect,
} from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const PNLIcon = ({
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
      fill="url(#paint0_radial_20049_54913)"
      fillOpacity="0.15"
    />
    <G clipPath="url(#clip0_20049_54913)">
      <Path
        d="M12.666 15.0003H17.3327M14.9993 12.667V17.3337"
        stroke="url(#paint1_linear_20049_54913)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Path
      d="M22.666 23H27.3327"
      stroke="url(#paint2_linear_20049_54913)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15 26L24 14"
      stroke="url(#paint3_linear_20049_54913)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Defs>
      <RadialGradient
        id="paint0_radial_20049_54913"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(20 10.3125) rotate(-90) scale(31.25)">
        <Stop stopColor="#8BD1B7" />
        <Stop offset="1" stopColor="#DFF0A6" stopOpacity="0" />
      </RadialGradient>
      <LinearGradient
        id="paint1_linear_20049_54913"
        x1="8.77713"
        y1="9.40033"
        x2="19.9152"
        y2="21.776"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#DFF0A6" />
        <Stop offset="1" stopColor="#8BD1B7" />
      </LinearGradient>
      <LinearGradient
        id="paint2_linear_20049_54913"
        x1="18.7771"
        y1="22.3"
        x2="19.6696"
        y2="26.9279"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#DFF0A6" />
        <Stop offset="1" stopColor="#8BD1B7" />
      </LinearGradient>
      <LinearGradient
        id="paint3_linear_20049_54913"
        x1="6.94"
        y1="35.58"
        x2="10.9384"
        y2="38.2201"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#DFF0A6" />
        <Stop offset="1" stopColor="#8BD1B7" />
      </LinearGradient>
      <ClipPath id="clip0_20049_54913">
        <Rect width="8" height="8" fill="white" transform="translate(11 11)" />
      </ClipPath>
    </Defs>
  </SvgFactory>
);
