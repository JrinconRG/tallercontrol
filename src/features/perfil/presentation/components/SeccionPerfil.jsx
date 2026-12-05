import { useId } from "react";
import PropTypes from "prop-types";

export default function SeccionPerfil({ titulo, descripcion, children }) {
  const tituloId = useId();

  return (
    <section className="perfil-seccion" aria-labelledby={tituloId}>
      <div>
        <h2 id={tituloId} className="perfil-seccion__titulo">
          {titulo}
        </h2>
        {descripcion && (
          <p className="perfil-seccion__descripcion">{descripcion}</p>
        )}
      </div>
      <div className="perfil-seccion__contenido">{children}</div>
    </section>
  );
}

SeccionPerfil.propTypes = {
  titulo: PropTypes.string.isRequired,
  descripcion: PropTypes.string,
  children: PropTypes.node,
};
