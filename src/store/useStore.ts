import { create } from 'zustand';

export type Gender = 'male' | 'female' | 'other' | null;
export type SearchPreference = 'any' | 'male' | 'female';

export interface UserProfile {
  username: string;
  avatar: string;
  level: number;
  xp: number;
  reputation: number;
  gender: Gender;
  isPremium: boolean;
}

interface AppState {
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  partner: UserProfile | null;
  setPartner: (partner: UserProfile | null) => void;
  roomId: string | null;
  setRoomId: (id: string | null) => void;
  searchPreference: SearchPreference;
  setSearchPreference: (pref: SearchPreference) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  partner: null,
  setPartner: (partner) => set({ partner }),
  roomId: null,
  setRoomId: (roomId) => set({ roomId }),
  searchPreference: 'any',
  setSearchPreference: (searchPreference) => set({ searchPreference }),
}));
