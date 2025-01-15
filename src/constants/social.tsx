import {
  SocialAppleIcon,
  SocialDiscordIcon,
  SocialGoogleIcon,
  SocialTwitterIcon,
} from '@/icons';
import { isAndroid } from '@/utils';
import { SocialProvider } from '@dynamic-labs/client';

const SOCIAL_LOGIN_METHODS_BASE: {
  icon: JSX.Element;
  provider: SocialProvider;
}[] = [
  { icon: <SocialGoogleIcon />, provider: 'google' },
  { icon: <SocialAppleIcon />, provider: 'apple' },
  { icon: <SocialDiscordIcon />, provider: 'discord' },
  {
    icon: <SocialTwitterIcon width={20} height={20} color="$white10" />,
    provider: 'twitter',
  },
];

export const SOCIAL_LOGIN_METHODS: {
  icon: JSX.Element;
  provider: SocialProvider;
}[] = isAndroid()
  ? SOCIAL_LOGIN_METHODS_BASE.filter(({ provider }) => provider !== 'apple')
  : SOCIAL_LOGIN_METHODS_BASE;

export const SOCIALS = {
  discord: 'https://discord.com/invite/defiapp',
  twitter: 'https://x.com/defidotapp',
  medium: 'https://blog.defi.app/',
};
