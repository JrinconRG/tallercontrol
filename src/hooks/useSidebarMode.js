import { useCallback, useSyncExternalStore } from "react";
import { useSidebarStore } from "../stores/sidebarStore";

function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
  );
}

export function useSidebarMode(role) {
  const preferCollapsed = useSidebarStore((s) => s.preferCollapsed);
  const isPhone = useMediaQuery("(max-width: 48rem)");
  const isTablet = useMediaQuery("(max-width: 70rem)");
  const isMedium = useMediaQuery("(max-width: 75rem)");
  const isWorker = role === "trabajador";

  // El trabajador conserva su riel y su barra inferior
  const isDrawer = !isWorker && isPhone;
  const canCollapse = isWorker ? !isTablet : !isPhone;
  const collapsed = canCollapse && (preferCollapsed ?? (!isWorker && isMedium));

  return { isDrawer, canCollapse, collapsed };
}
