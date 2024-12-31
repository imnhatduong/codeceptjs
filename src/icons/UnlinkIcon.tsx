import { Path, G, Defs, Rect, ClipPath } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const UnlinkIcon = ({
  width = '$4',
  height = '$4',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 16 16"
    width={width}
    height={height}
    color={color}
    fill="none"
    {...rest}>
    <G clip-path="url(#clip0_22008_59)">
      <Path
        d="M12.5597 8.16683L13.7063 7.02683H13.693C14.3068 6.39085 14.6431 5.53731 14.6281 4.65361C14.6131 3.76991 14.248 2.92827 13.613 2.31349C12.991 1.71362 12.1605 1.37842 11.2963 1.37842C10.4322 1.37842 9.60171 1.71362 8.97967 2.31349L7.83301 3.45349M3.4463 7.8335L2.3063 8.9735C1.69255 9.60947 1.35625 10.463 1.37125 11.3467C1.38625 12.2304 1.75132 13.0721 2.3863 13.6868C3.00834 14.2867 3.83881 14.6219 4.70297 14.6219C5.56713 14.6219 6.3976 14.2867 7.01963 13.6868L8.15963 12.5468M5.33301 1.3335V3.3335M1.33301 5.3335H3.33301M10.6663 12.6668V14.6668M12.6663 10.6668H14.6663"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_22008_59">
        <Rect width="16" height="16" fill="white" />
      </ClipPath>
    </Defs>
  </SvgFactory>
);
