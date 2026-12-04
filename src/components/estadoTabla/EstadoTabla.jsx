import "./EstadoTabla.css";

export default function EstadoTabla({
  cargando,
  error,
  onReintentar,
  vacio,
  textoCargando = "Cargando…",
  children,
}) {
  if (cargando) {
    return (
      <p className="estado-tabla" role="status">
        {textoCargando}
      </p>
    );
  }

  if (error) {
    return (
      <div className="estado-tabla" role="alert">
        <p>{error}</p>
        {onReintentar && (
          <button
            type="button"
            className="btn btn-ghost "
            onClick={() => onReintentar()}
          >
            Reintentar
          </button>
        )}
      </div>
    );
  }

  if (vacio) return <div className="estado-tabla">{vacio}</div>;

  return children;
}
