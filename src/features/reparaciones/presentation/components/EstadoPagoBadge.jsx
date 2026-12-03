import { formatFechaCorta } from "../../../../utils/formatearFechas";

export default function EstadoPagoBadge({ extra }) {
  if (!extra.estaPagado()) {
    return (
      <span className="extra-hist__badge extra-hist__badge--pendiente">
        Pendiente
      </span>
    );
  }
  return (
    <span className="extra-hist__badge extra-hist__badge--pagado">
      Pagado{extra.fechaPago ? ` ${formatFechaCorta(extra.fechaPago)}` : ""}
    </span>
  );
}
