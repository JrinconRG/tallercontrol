import { Icon } from "../ui/Icon";
import { useAuthStore } from "../../stores/authStore.js";
import { useSidebarStore } from "../../stores/sidebarStore";
import { useSidebarMode } from "../../hooks/useSidebarMode";

export default function MenuButton() {
  const { role } = useAuthStore();
  const { isDrawer } = useSidebarMode(role);
  const openDrawer = useSidebarStore((s) => s.openDrawer);

  if (!isDrawer) return null;

  return (
    <button
      type="button"
      className="menu-button"
      onClick={openDrawer}
      aria-label="Abrir menú"
    >
      <Icon name="Menu" size={24} />
    </button>
  );
}
