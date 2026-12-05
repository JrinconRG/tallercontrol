import { useEffect, useId } from "react";
import PropTypes from "prop-types";
import { Icon } from "../ui/Icon";
import { usePopover } from "../../hooks/usePopover";
import { obtenerIniciales } from "../../utils/ObtenerIniciales";
import "./UserMenu.css";

const SELECTOR_ITEMS = '[role="menuitem"]:not(:disabled)';

export default function UserMenu({
  nombre,
  rol,
  empresa,
  onPerfil,
  onLogout,
  cerrandoSesion = false,
}) {
  const menuId = useId();
  const { open, toggle, close, triggerRef, panelRef } = usePopover();

  // Al abrir, el foco pasa a la primera opción
  useEffect(() => {
    if (open) panelRef.current?.querySelector(SELECTOR_ITEMS)?.focus();
  }, [open, panelRef]);

  // Navegación con flechas, Inicio y Fin dentro del menú
  const moverFoco = (e) => {
    const items = [...panelRef.current.querySelectorAll(SELECTOR_ITEMS)];
    if (items.length === 0) return;

    const actual = items.indexOf(document.activeElement);
    const destinos = {
      ArrowDown: (actual + 1) % items.length,
      ArrowUp: (actual - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    if (!(e.key in destinos)) return;

    e.preventDefault();
    items[destinos[e.key]].focus();
  };

  const irAlPerfil = () => {
    close();
    onPerfil();
  };

  return (
    <div className="user-menu">
      <button
        ref={triggerRef}
        type="button"
        className="user-menu__trigger"
        aria-label="Menú de usuario"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={toggle}
      >
        <span className="user-menu__avatar" aria-hidden="true">
          {obtenerIniciales(nombre) || "?"}
        </span>
        <span className="user-menu__chevron" aria-hidden="true">
          <Icon name="ChevronDown" size={16} />
        </span>
      </button>

      {open && (
        <div ref={panelRef} className="user-menu__panel">
          <div className="user-menu__info">
            <span className="user-menu__nombre">{nombre || "Mi cuenta"}</span>
            {rol && <span className="user-menu__rol">{rol}</span>}
            {empresa && <span className="user-menu__empresa">{empresa}</span>}
          </div>

          <div
            id={menuId}
            role="menu"
            tabIndex={-1}
            aria-label="Menú de usuario"
            onKeyDown={moverFoco}
          >
            {onPerfil && (
              <button
                type="button"
                role="menuitem"
                className="user-menu__item"
                onClick={irAlPerfil}
              >
                <Icon name="User" size={18} />
                Mi perfil
              </button>
            )}
            <button
              type="button"
              role="menuitem"
              className="user-menu__item user-menu__item--peligro"
              onClick={onLogout}
              disabled={cerrandoSesion}
            >
              <Icon name="LogOut" size={18} />
              {cerrandoSesion ? "Cerrando sesión…" : "Cerrar sesión"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

UserMenu.propTypes = {
  nombre: PropTypes.string,
  rol: PropTypes.string,
  empresa: PropTypes.string,
  onPerfil: PropTypes.func,
  onLogout: PropTypes.func.isRequired,
  cerrandoSesion: PropTypes.bool,
};
