import { create } from "zustand";
import { persist } from "zustand/middleware";

type searchState = {
  search: string | null;
  setSearch: (v: string | null) => void;
};

export const useSearchStore = create(
  persist<searchState>(
    (set) => ({
      search: null,
      setSearch: (v) => set({ search: v }),
    }),
    { name: "search-store" } // localStorage
  )
);
