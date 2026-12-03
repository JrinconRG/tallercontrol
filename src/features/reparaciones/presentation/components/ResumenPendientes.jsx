import { Icon } from "../../../../components/ui/Icon";
import { pesos } from "../../../../utils/formatearPesos";

export default function ResumenPendientes({
  total,
  cantidad,
  cargando = false,
}) {
  return (
    <div className="extra-hist__metricas">
      <div className="extra-hist__metrica">
        <span
          className="extra-hist__metrica-icono extra-hist__metrica-icono--pendiente"
          aria-hidden="true"
        >
          <Icon name="Coins" size={20} />
        </span>
        <div className="extra-hist__metrica-texto">
          <span className="extra-hist__metrica-label">Pendientes de pago</span>
          <strong className="extra-hist__metrica-valor">
            {cargando ? "—" : pesos(total)}
          </strong>
        </div>
      </div>

      <div className="extra-hist__metrica">
        <span className="extra-hist__metrica-icono" aria-hidden="true">
          <Icon name="Receipt" size={20} />
        </span>
        <div className="extra-hist__metrica-texto">
          <span className="extra-hist__metrica-label">Registros sin pagar</span>
          <strong className="extra-hist__metrica-valor">
            {cargando ? "—" : cantidad}
          </strong>
        </div>
      </div>
    </div>
  );
}
