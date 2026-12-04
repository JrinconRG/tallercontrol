import ColorBadge from "../../../../../components/colorBadge/ColorBadge";
import EstadoPagoBadge from "../../../../../components/estadoPagoBadge/EstadoPagoBadge";
import { calcularTiempoTranscurrido } from "../../../../../utils/calcularTranscurrido";
import { formatFechaCorta } from "../../../../../utils/formatearFechas";
import { pesos } from "../../../../../utils/formatearPesos";
import { renderDosLineas } from "../../../../../utils/renderDosLineas";

const detalleExtras = (proceso) =>
  Number(proceso.totalExtras) > 0
    ? `Incluye ${pesos(proceso.totalExtras)} en extras`
    : null;

export const COLUMNAS_HISTORIAL = [
  {
    key: "cofre",
    label: "Cofre",
    minWidth: 160,
    render: (proceso) =>
      renderDosLineas(
        proceso.codigoCofre,
        proceso.referenciaNombre,
        "Sin referencia",
      ),
  },
  {
    key: "color",
    label: "Color",
    render: (proceso) => (
      <ColorBadge color={proceso.color} colorHex={proceso.colorHex} />
    ),
  },
  {
    key: "asignado",
    label: "Cliente / Asignado",
    wrap: true,
    minWidth: 180,
  },
  {
    key: "produccion",
    label: "Producción",
    minWidth: 180,
    render: (proceso) =>
      renderDosLineas(
        calcularTiempoTranscurrido(proceso.fechaInicio, proceso.fechaFin),
        `${formatFechaCorta(proceso.fechaInicio)} a ${formatFechaCorta(proceso.fechaFin)}`,
      ),
  },
  {
    key: "totalCofre",
    label: "Total cofre",
    align: "right",
    render: (proceso) =>
      renderDosLineas(
        pesos(proceso.obtenerTotalCofre()),
        detalleExtras(proceso),
        "Sin extras",
      ),
  },
  {
    key: "pagoEstado",
    label: "Estado liquidación",
    align: "center",
    render: (proceso) => (
      <EstadoPagoBadge estado={proceso.obtenerEstadoPago()} />
    ),
  },
];
