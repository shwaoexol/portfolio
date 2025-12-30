import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useReposStore = create((set) => ({
  repos: [],
  setRepos: (repos) => set({ repos }),
}));

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'theme-storage',
    }
  )
)