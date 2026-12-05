import PropTypes from "prop-types";
import { obtenerIniciales } from "../../../../utils/ObtenerIniciales";

export default function TarjetaIdentidad({ nombre, usuario, rol, empresa }) {
  return (
    <div className="perfil-identidad">
      <span className="perfil-identidad__avatar" aria-hidden="true">
        {obtenerIniciales(nombre) || "?"}
      </span>

      <div className="perfil-identidad__texto">
        <p className="perfil-identidad__nombre">
          {nombre}
          {rol && <span className="perfil-identidad__rol">{rol}</span>}
        </p>

        <dl className="perfil-datos">
          <div>
            <dt>Usuario</dt>
            <dd>{usuario}</dd>
          </div>
          <div>
            <dt>Empresa</dt>
            <dd>{empresa}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

TarjetaIdentidad.propTypes = {
  nombre: PropTypes.string,
  usuario: PropTypes.string,
  rol: PropTypes.string,
  empresa: PropTypes.string,
};
