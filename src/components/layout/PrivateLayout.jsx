import { Outlet, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useSidebarMode } from "../../hooks/useSidebarMode";

import { useAuthStore } from "../../stores/authStore.js";
import AccessibilityControl from "../accessibility/AccessibilityControl";

export default function PrivateLayout() {
  const { isAuthenticated, role } = useAuthStore();
  const { isDrawer, collapsed } = useSidebarMode(role);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div
      className="app-layout"
      data-role={role}
      data-collapsed={collapsed}
      data-drawer={isDrawer}
    >
      <Sidebar role={role} />
      <Header />

      <div className="main-content">
        <Outlet />
      </div>
      <AccessibilityControl />
    </div>
  );
}
