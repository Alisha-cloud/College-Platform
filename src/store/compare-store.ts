import { create } from "zustand";

interface CompareStore {
  selected: string[];

  addCollege: (id: string) => void;

  removeCollege: (id: string) => void;
}

export const useCompareStore =
  create<CompareStore>((set, get) => ({
    selected: [],

    addCollege: (id) => {
      const current = get().selected;

      if (
        current.includes(id) ||
        current.length >= 3
      ) {
        return;
      }

      set({
        selected: [...current, id],
      });
    },

    removeCollege: (id) => {
      set({
        selected: get().selected.filter(
          (item) => item !== id
        ),
      });
    },
  }));