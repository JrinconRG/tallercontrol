import PropTypes from "prop-types";
import { formatFechaCorta } from "../../utils/formatearFechas";
import "./EstadoPagoBadge.css";

const ETIQUETAS = {
  pagado: "Pagado",
  parcial: "Parcial",
  pendiente: "Pendiente",
};

export default function EstadoPagoBadge({ estado, pagado, fechaPago }) {
  const actual = estado ?? (pagado ? "pagado" : "pendiente");
  const fecha =
    actual === "pagado" && fechaPago ? ` ${formatFechaCorta(fechaPago)}` : "";

  return (
    <span className={`badge-pago badge-pago--${actual}`}>
      {ETIQUETAS[actual]}
      {fecha}
    </span>
  );
}

EstadoPagoBadge.propTypes = {
  estado: PropTypes.oneOf(["pagado", "parcial", "pendiente"]),
  pagado: PropTypes.bool,
  fechaPago: PropTypes.string,
};
