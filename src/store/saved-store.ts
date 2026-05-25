import { create } from "zustand";

interface SavedStore {
  saved: string[];

  toggleSaved: (id: string) => void;
}

export const useSavedStore =
  create<SavedStore>((set, get) => ({
    saved: [],

    toggleSaved: (id) => {
      const current = get().saved;

      if (current.includes(id)) {
        set({
          saved: current.filter(
            (item) => item !== id
          ),
        });
      } else {
        set({
          saved: [...current, id],
        });
      }
    },
  }));