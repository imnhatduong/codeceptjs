import { User } from '@/interfaces';

export type UserState = {
  user?: User;
};

export type UserStore = UserState & {
  setUser: (user: User) => void;
  clearUser: () => void;
};
