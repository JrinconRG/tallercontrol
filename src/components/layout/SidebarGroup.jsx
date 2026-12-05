import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { Icon } from "../ui/Icon";
import { usePopover } from "../../hooks/usePopover";

export default function SidebarGroup({
  item,
  collapsed,
  expanded,
  hasActiveChild,
  onToggle,
  onNavigate,
}) {
  const { open, toggle, close, triggerRef, panelRef } = usePopover();
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const showPopover = collapsed && open;
  const isOpen = !collapsed && expanded;

  // Ubica el popover al lado del icono, sin salirse de la pantalla
  useLayoutEffect(() => {
    if (!showPopover) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const height = panelRef.current.offsetHeight;
    setCoords({
      top: Math.max(8, Math.min(rect.top, window.innerHeight - height - 8)),
      left: rect.right + 12,
    });
    panelRef.current.querySelector("a")?.focus({ preventScroll: true });
  }, [showPopover, triggerRef, panelRef]);

  // Se cierra si cambia el tamaño de la ventana o se retrae/expande
  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, [open, close]);

  useEffect(() => {
    close();
  }, [collapsed, close]);

  const links = item.children.map((child) => (
    <NavLink
      key={child.path}
      to={child.path}
      end={child.end ?? true}
      onClick={() => {
        close();
        onNavigate();
      }}
      className={({ isActive }) =>
        `sidebar-subitem ${isActive ? "active" : ""}`
      }
    >
      <Icon name={child.icon} size={24} />
      <span>{child.label}</span>
    </NavLink>
  ));

  return (
    <div className="sidebar-group">
      <button
        ref={triggerRef}
        type="button"
        title={collapsed && !open ? item.label : undefined}
        aria-label={item.label}
        aria-expanded={collapsed ? open : isOpen}
        className={`sidebar-item sidebar-group-btn ${
          collapsed && hasActiveChild ? "active" : ""
        }`}
        onClick={collapsed ? toggle : onToggle}
      >
        <div className="sidebar-conjunto">
          <Icon name={item.icon} size={25} />
          <div className="sidebar-item-label">{item.label}</div>
        </div>
        {!collapsed && (
          <Icon
            name="ChevronDown"
            size={16}
            className={`sidebar-chevron ${isOpen ? "open" : ""}`}
          />
        )}
      </button>

      <div className={`sidebar-group-body ${isOpen ? "open" : ""}`}>
        {!collapsed && links}
      </div>

      {showPopover &&
        createPortal(
          <div ref={panelRef} className="sidebar-popover" style={coords}>
            <p className="sidebar-section">{item.label}</p>
            {links}
          </div>,
          document.body,
        )}
    </div>
  );
}
