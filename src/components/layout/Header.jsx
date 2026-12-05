import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/header.css";
import { useAuthStore } from "../../stores/authStore";
import UserMenu from "../userMenu/UserMenu";
import MenuButton from "./MenuButton.jsx";

const TITULO = "Bienvenidos";

const ETIQUETA_ROL = {
  gerente: "Gerente",
  trabajador: "Trabajador",
};

export default function Header() {
  // Selectores: el header solo se vuelve a renderizar cuando cambia lo que usa
  const role = useAuthStore((s) => s.role);
  const nombre = useAuthStore((s) => s.user?.nombre);
  const empresaNombre = useAuthStore((s) => s.empresaNombre);
  const logout = useAuthStore((s) => s.logout);

  const navigate = useNavigate();
  const [cerrandoSesion, setCerrandoSesion] = useState(false);

  const handleLogout = async () => {
    setCerrandoSesion(true);
    try {
      // El store siempre limpia la sesión, aunque falle la llamada al servidor
      await logout();
    } finally {
      setCerrandoSesion(false);
    }
  };

  return (
    <header className="header">
      <MenuButton />
      <div className="header-brand">
        <span className="header-logo">SIGEC</span>
        <div className="header-title">{TITULO}</div>
      </div>

      <div className="header-actions">
        {role === "gerente" && (
          <div className="header-contenedor-boton">
            <button
              type="button"
              className="btn btn-header"
              onClick={() => navigate("/gerente/nomina/fecha")}
            >
              Generar nómina
            </button>
          </div>
        )}

        <UserMenu
          nombre={nombre}
          rol={ETIQUETA_ROL[role]}
          empresa={empresaNombre}
          onPerfil={
            role === "gerente" ? () => navigate("/gerente/perfil") : undefined
          }
          onLogout={handleLogout}
          cerrandoSesion={cerrandoSesion}
        />
      </div>
    </header>
  );
}
