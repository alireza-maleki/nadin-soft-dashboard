import { create } from "zustand";
import { persist } from "zustand/middleware";

type UIState = {
  isDark: boolean;
  lang: "en" | "fa";
  toggleDark: () => void;
  setLang: (l: "en" | "fa") => void;
};

export const useUIStore = create(
  persist<UIState>(
    (set) => ({
      isDark: false,
      lang: "en",
      toggleDark: () => set((s) => ({ isDark: !s.isDark })),
      setLang: (l) => set({ lang: l }),
    }),
    { name: "ui-store" } // localStorage
  )
);
