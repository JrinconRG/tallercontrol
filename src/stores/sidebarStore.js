import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useSidebarStore = create(
  persist(
    (set) => ({
      preferCollapsed: null,
      drawerOpen: false,
      setCollapsed: (value) => set({ preferCollapsed: value }),
      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),
    }),
    {
      name: "sigec-sidebar",
      partialize: (state) => ({ preferCollapsed: state.preferCollapsed }),
    },
  ),
);
