import type { UserProfile } from '@dynamic-labs/types';

export type UserState = {
  user?: UserProfile;
};

export type UserStore = UserState & {
  setUser: (user: UserProfile) => void;
  clearUser: () => void;
};
