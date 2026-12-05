import { useEffect, useId } from "react";
import PropTypes from "prop-types";
import DrawerHeader from "../drawer/DrawerHeader";

export default function Drawer({
  titulo,
  subtitulo,
  cabecera,
  onClose,
  children,
}) {
  const tituloId = useId();

  useEffect(() => {
    const alPresionar = (e) => {
      if (e.key === "Escape") onClose();
    };
    globalThis.addEventListener("keydown", alPresionar);
    return () => globalThis.removeEventListener("keydown", alPresionar);
  }, [onClose]);

  return (
    <div className="drawer-overlay">
      <button
        className="drawer-backdrop"
        type="button"
        aria-label="Cerrar detalle"
        onClick={onClose}
      />
      <dialog
        className="drawer"
        open
        aria-modal="true"
        aria-labelledby={cabecera ? undefined : tituloId}
        aria-label={cabecera ? titulo : undefined}
      >
        {cabecera ?? (
          <DrawerHeader
            tituloId={tituloId}
            titulo={titulo}
            subtitulo={subtitulo}
            onClose={onClose}
          />
        )}
        <div className="drawer-body">{children}</div>
      </dialog>
    </div>
  );
}

Drawer.propTypes = {
  titulo: PropTypes.string.isRequired,
  subtitulo: PropTypes.string,
  cabecera: PropTypes.node,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node,
};
