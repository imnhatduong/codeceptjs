import { G, Path, Rect, Defs, ClipPath, Circle } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const TokenEthereumIcon = ({
  width = '$7',
  height = '$7',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 512 512"
    fill="white"
    width={width}
    height={height}
    {...rest}>
    <Defs>
      {/* ClipPath to make the content circular */}
      <ClipPath id="circleClip">
        <Circle cx="256" cy="256" r="256" />
      </ClipPath>
    </Defs>
    <G clipPath="url(#circleClip)">
      <Rect width="512" height="512" fill="#ffffff" />
      <Path fill="#3C3C3B" d="m256 362v107l131-185z" />
      <Path fill="#343434" d="m256 41l131 218-131 78-132-78" />
      <Path fill="#8C8C8C" d="m256 41v158l-132 60m0 25l132 78v107" />
      <Path fill="#141414" d="m256 199v138l131-78" />
      <Path fill="#393939" d="m124 259l132-60v138" />
    </G>
  </SvgFactory>
);
