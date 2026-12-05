import PropTypes from "prop-types";
import { Icon } from "../../../../components/ui/Icon";
import { obtenerIniciales } from "../../../../utils/ObtenerIniciales";

export default function TarjetaIdentidad({
  nombre,
  usuario,
  rol,
  empresa,
  correo,
}) {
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

        <ul className="perfil-identidad__datos">
          <li>
            <Icon name="User" size={16} />
            <span className="sr-only">Usuario: </span>
            {usuario}
          </li>
          <li>
            <Icon name="Mail" size={16} />
            <span className="sr-only">Correo: </span>
            {correo}
          </li>
          <li>
            <Icon name="Building2" size={16} />
            <span className="sr-only">Empresa: </span>
            {empresa}
          </li>
        </ul>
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
