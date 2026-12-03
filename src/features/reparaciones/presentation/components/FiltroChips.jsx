export default function FiltroChips({ label, opciones, valor, onChange }) {
  return (
    <div className="extra-hist__chips" aria-label={label}>
      {opciones.map((o) => (
        <button
          key={o.value}
          type="button"
          className={`extra-hist__chip ${valor === o.value ? "is-activo" : ""}`}
          aria-pressed={valor === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
