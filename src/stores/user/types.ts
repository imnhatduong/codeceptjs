import { User } from '@/interfaces';

export type UserState = {
  user?: User;
  isEnabledBiometric: boolean;
};

export type UserStore = UserState & {
  setUser: (user: User) => void;
  clearUser: () => void;
  setEnabledBiometric: (enable: boolean) => void;
};
