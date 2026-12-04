import PropTypes from "prop-types";
import { Icon } from "../ui/Icon";
import { formatearMinutosA_DHMS } from "../../utils/timeFormatter";
import { calcularTiempoTranscurrido } from "../../utils/calcularTranscurrido";
import { pesos } from "../../utils/formatearPesos";
import "./FaseDetalle.css";

const ESTADOS = {
  finalizado: "Completado",
  en_proceso: "En progreso",
  pendiente: "Pendiente",
};

const formatearFecha = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("es-CO", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const contarFotos = (fotos) => {
  if (Array.isArray(fotos)) return fotos.length;
  return fotos ? 1 : 0;
};

export default function FaseDetalle({ fase, onVerFotos }) {
  if (!fase) return null;

  const estado = (fase.estado ?? "pendiente").toLowerCase();
  const finalizada = estado === "finalizado";
  const enProceso = estado === "en_proceso";
  const cantFotos = contarFotos(fase.fotosEvidencia);

  // Solo se muestran los datos que existen para el estado de la fase
  const datos = [
    enProceso &&
      fase.fechaInicio && {
        etiqueta: "Transcurrido",
        valor: calcularTiempoTranscurrido(fase.fechaInicio),
      },
    finalizada &&
      fase.duracion != null && {
        etiqueta: "Duración",
        valor: formatearMinutosA_DHMS(fase.duracion),
      },
    fase.valor != null && { etiqueta: "Valor", valor: pesos(fase.valor) },
    fase.fechaInicio && {
      etiqueta: "Inicio",
      valor: formatearFecha(fase.fechaInicio),
    },
    finalizada &&
      fase.fechaFin && {
        etiqueta: "Fin",
        valor: formatearFecha(fase.fechaFin),
      },
  ].filter(Boolean);

  return (
    <div className={`fd-panel fd-panel--${estado}`}>
      <div className="fd-encabezado">
        <p className="fd-titulo">
          <strong>{fase.cargoNombre}</strong>
          <span className="fd-trabajador">
            {" · "}
            {fase.trabajadorNombreCompleto || "Sin asignar"}
          </span>
        </p>
        <span className={`fd-estado fd-estado--${estado}`}>
          {ESTADOS[estado] ?? estado}
        </span>
      </div>

      {datos.length > 0 && (
        <dl className="fd-datos">
          {datos.map(({ etiqueta, valor }) => (
            <div key={etiqueta} className="fd-dato">
              <dt className="fd-dato-etiqueta">{etiqueta}</dt>
              <dd className="fd-dato-valor">{valor}</dd>
            </div>
          ))}
        </dl>
      )}

      {finalizada && cantFotos > 0 && (
        <button
          type="button"
          className="fd-fotos-btn"
          onClick={() => onVerFotos?.(fase)}
        >
          <Icon name="Images" size={18} />
          Ver fotos de evidencia ({cantFotos})
        </button>
      )}

      {enProceso && (
        <p className="fd-hint">
          <Icon name="Info" size={16} />
          Las fotos de evidencia estarán disponibles al completar la fase
        </p>
      )}
    </div>
  );
}

FaseDetalle.propTypes = {
  fase: PropTypes.shape({
    cargoNombre: PropTypes.string,
    estado: PropTypes.string,
    trabajadorNombreCompleto: PropTypes.string,
    duracion: PropTypes.number,
    fechaInicio: PropTypes.string,
    fechaFin: PropTypes.string,
    valor: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    fotosEvidencia: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  }),
  onVerFotos: PropTypes.func,
};
