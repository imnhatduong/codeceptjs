import { G, Path, Defs, ClipPath } from 'react-native-svg';
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const CopyIcon = (props: SvgFactoryProps) => (
  <SvgFactory viewBox="0 0 24 24" width={24} height={24} fill="none" {...props}>
    <G
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      clipPath="url(#a)">
      <Path d="M13.333 5.333H6.666c-.736 0-1.333.597-1.333 1.334v6.667c0 .736.597 1.333 1.333 1.333h6.667c.736 0 1.333-.597 1.333-1.333V6.667c0-.737-.597-1.333-1.333-1.333Z" />
      <Path d="M2.666 10.667c-.733 0-1.333-.6-1.333-1.333V2.667c0-.733.6-1.333 1.333-1.333h6.667c.733 0 1.333.6 1.333 1.333" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h16v16H0z" />
      </ClipPath>
    </Defs>
  </SvgFactory>
);
