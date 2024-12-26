import {
  SocialAppleIcon,
  SocialDiscordIcon,
  SocialGoogleIcon,
  SocialTwitterIcon,
} from '@/icons';
import { SocialProvider } from '@dynamic-labs/client';

export const SOCIAL_LOGIN_METHODS: {
  icon: JSX.Element;
  provider: SocialProvider;
}[] = [
  { icon: <SocialGoogleIcon />, provider: 'google' },
  { icon: <SocialAppleIcon />, provider: 'apple' },
  { icon: <SocialDiscordIcon />, provider: 'discord' },
  { icon: <SocialTwitterIcon />, provider: 'twitter' },
];
