import PropTypes from "prop-types";
import { Icon } from "../ui/Icon";
import "./DrawerHeader.css";

export default function DrawerHeader({ tituloId, titulo, subtitulo, onClose }) {
  return (
    <div className="drawer-header">
      <div>
        <h3 id={tituloId} className="drawer-header__titulo">
          {titulo}
        </h3>
        {subtitulo && <p className="drawer-header__subtitulo">{subtitulo}</p>}
      </div>
      <button
        type="button"
        className="drawer-header__cerrar"
        aria-label="Cerrar detalle"
        onClick={onClose}
      >
        <Icon name="X" size={18} />
      </button>
    </div>
  );
}

DrawerHeader.propTypes = {
  tituloId: PropTypes.string,
  titulo: PropTypes.string.isRequired,
  subtitulo: PropTypes.string,
  onClose: PropTypes.func.isRequired,
};
