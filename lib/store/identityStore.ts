import { create } from "zustand";
import { persist } from "zustand/middleware";

type IdentityMode = "public" | "anonymous";

interface AnonymousIdentity {
  id: string;
  animalType: string;
  colorScheme: string;
  displayName: string;
}

interface IdentityState {
  mode: IdentityMode;
  anonymousIdentity: AnonymousIdentity | null;

  // Actions
  setMode: (mode: IdentityMode) => void;
  toggleMode: () => void;
  setAnonymousIdentity: (identity: AnonymousIdentity) => void;
}

export const useIdentityStore = create<IdentityState>()(
  persist(
    (set) => ({
      mode: "public",
      anonymousIdentity: null,

      setMode: (mode) => set({ mode }),

      toggleMode: () =>
        set((state) => ({
          mode: state.mode === "public" ? "anonymous" : "public",
        })),

      setAnonymousIdentity: (identity) => set({ anonymousIdentity: identity }),
    }),
    {
      name: "identity-storage",
    },
  ),
);
