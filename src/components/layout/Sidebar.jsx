import { Fragment, useEffect, useState } from "react";
import { useLocation, useNavigate, NavLink } from "react-router-dom";
import "../../styles/sidebar.css";
import logo from "../../../public/logitosigec.png";
import { Icon } from "../ui/Icon";
import { menuSidebardByRole } from "./menuconfig";
import { useAuthStore } from "../../stores/authStore.js";
import { useSidebarStore } from "../../stores/sidebarStore";
import { useSidebarMode } from "../../hooks/useSidebarMode";
import SidebarGroup from "./SidebarGroup";

import { useToast } from "../../hooks/useToast";
import { getAppErrorMessage } from "../../shared/errors/getAppErrorMessage";

export default function Sidebar() {
  const { role, logout } = useAuthStore();
  const { showError } = useToast();
  const navigate = useNavigate();
  const { isDrawer, canCollapse, collapsed } = useSidebarMode(role);
  const { drawerOpen, closeDrawer, setCollapsed } = useSidebarStore();

  const location = useLocation();
  const menu = menuSidebardByRole[role] || [];

  const isPathActive = (path, end = true) =>
    end
      ? location.pathname === path
      : location.pathname === path || location.pathname.startsWith(path + "/");

  const hasActiveChild = (item) =>
    item.children?.some((child) => isPathActive(child.path, child.end));

  const [openGroup, setOpenGroup] = useState(
    menu.find(hasActiveChild)?.label || null,
  );

  useEffect(() => {
    closeDrawer();
  }, [location.pathname, closeDrawer]);

  const toggleGroup = (label) => {
    setOpenGroup((prev) => (prev === label ? null : label));
  };

  const actions = {
    crear: () => navigate("/trabajador/inicio?crear=1"),
    logout: async () => {
      try {
        await logout();
      } catch (error) {
        showError("No se pudo cerrar la sesión", getAppErrorMessage(error));
      }
    },
  };

  const renderItem = (item) => {
    // Acción (Crear, Salir): botón, no ruta
    if (item.type === "action") {
      return (
        <button
          type="button"
          title={collapsed ? item.label : undefined}
          aria-label={item.label}
          className={`sidebar-item sidebar-action ${
            item.variant === "primary" ? "sidebar-action--primary" : ""
          } ${item.pushBottom ? "sidebar-action--end" : ""}`}
          onClick={actions[item.action]}
        >
          <div className="sidebar-conjunto">
            <Icon name={item.icon} size={25} />
            <div className="sidebar-item-label">{item.label}</div>
          </div>
        </button>
      );
    }

    // Item simple, sin hijos -> link directo
    if (!item.children) {
      return (
        <NavLink
          to={item.path}
          end={item.end ?? true}
          title={collapsed ? item.label : undefined}
          aria-label={item.label}
          onClick={closeDrawer}
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <div className="sidebar-conjunto">
            <Icon name={item.icon} size={25} />
            <div className="sidebar-item-label">{item.label}</div>
          </div>
        </NavLink>
      );
    }

    // Item con hijos -> acordeón (expandido) o popover (retraído)
    return (
      <SidebarGroup
        item={item}
        collapsed={collapsed}
        expanded={openGroup === item.label}
        hasActiveChild={hasActiveChild(item)}
        onToggle={() => toggleGroup(item.label)}
        onNavigate={closeDrawer}
      />
    );
  };

  return (
    <>
      {isDrawer && drawerOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={closeDrawer}
          aria-label="Cerrar menú"
        />
      )}

      <aside className={`sidebar ${isDrawer && drawerOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <div className="sidebar-logo">
            <img src={logo} alt="" className="sidebar-logo-img" />
            <div className="sidebar-logo-text">
              <span>SIGEC</span>
              <small>Gestión de taller</small>
            </div>
          </div>

          {(canCollapse || isDrawer) && (
            <button
              type="button"
              className="sidebar-toggle"
              onClick={isDrawer ? closeDrawer : () => setCollapsed(!collapsed)}
              aria-label={
                isDrawer
                  ? "Cerrar menú"
                  : collapsed
                    ? "Expandir menú"
                    : "Retraer menú"
              }
            >
              <Icon
                name={
                  isDrawer ? "X" : collapsed ? "ChevronRight" : "ChevronLeft"
                }
                size={18}
              />
            </button>
          )}
        </div>

        <nav className="sidebar-menu">
          {menu.map((item) => (
            <Fragment key={item.action || item.path || item.label}>
              {item.section && (
                <p className="sidebar-section">{item.section}</p>
              )}
              {renderItem(item)}
            </Fragment>
          ))}
        </nav>
      </aside>
    </>
  );
}
