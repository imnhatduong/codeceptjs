import {
  SocialAppleIcon,
  SocialDiscordIcon,
  SocialGoogleIcon,
  SocialTwitterIcon,
  SocialFacebookIcon,
} from '@/icons';
import { SocialProvider } from '@dynamic-labs/client';

export const SOCIAL_LOGIN_METHODS_BASE: {
  icon: JSX.Element;
  provider: SocialProvider;
  isDisabled?: boolean;
}[] = [
  { icon: <SocialGoogleIcon />, provider: 'google' },
  { icon: <SocialAppleIcon />, provider: 'apple' },
  { icon: <SocialFacebookIcon />, provider: 'facebook', isDisabled: true },
  { icon: <SocialDiscordIcon />, provider: 'discord' },
  {
    icon: <SocialTwitterIcon width={20} height={20} color="$white10" />,
    provider: 'twitter',
  },
];

export const SOCIALS = {
  discord: 'https://discord.com/invite/defiapp',
  twitter: 'https://x.com/defidotapp',
  medium: 'https://blog.defi.app/',
};
