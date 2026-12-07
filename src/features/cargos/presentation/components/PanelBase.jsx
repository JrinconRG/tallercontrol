import PropTypes from "prop-types";

export default function PanelBase({ titulo, descripcion, children }) {
  return (
    <section className="panel-config">
      <header className="panel-config__header">
        <h2>{titulo}</h2>
        {descripcion && <p>{descripcion}</p>}
      </header>
      {children}
    </section>
  );
}

PanelBase.propTypes = {
  titulo: PropTypes.string.isRequired,
  descripcion: PropTypes.string,
  children: PropTypes.node,
};
