import { create } from 'zustand';

interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  isBot: boolean;
  lastActivaty: string;
}

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  setField: (field: keyof User, value: any) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,

  // 🔹 Butun user obyektini o‘rnatish
  setUser: (user) => set({ user }),

  // 🔹 Faqat bitta fieldni yangilash
  setField: (field, value) =>
    set((state) =>
      state.user
        ? { user: { ...state.user, [field]: value } }
        : state
    ),

  // 🔹 Userni tozalash
  clearUser: () => set({ user: null }),
}));
