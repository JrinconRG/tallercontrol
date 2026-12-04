import { Icon } from "../../../../../components/ui/Icon";
import EstadoPagoBadge from "../../../../../components/estadoPagoBadge/EstadoPagoBadge";
import { calcularTiempoTranscurrido } from "../../../../../utils/calcularTranscurrido";
import { formatFechaCorta } from "../../../../../utils/formatearFechas";
import { pesos } from "../../../../../utils/formatearPesos";
const renderDosLineas = (principal, secundario) => (
  <div className="drawer-cofre__celda">
    <span className="drawer-cofre__celda-principal">{principal || "—"}</span>
    <span className="drawer-cofre__celda-secundaria">
      {secundario || "Sin asignar"}
    </span>
  </div>
);

export const crearColumnasFases = ({ onVerImagen }) => [
  {
    key: "cargoNombre",
    label: "Fase / Encargado",
    wrap: true,
    minWidth: 180,
    render: (fase) =>
      renderDosLineas(fase.cargoNombre, fase.trabajadorNombreCompleto),
  },
  {
    key: "duracion",
    label: "Duración",
    render: (fase) =>
      calcularTiempoTranscurrido(fase.fechaInicio, fase.fechaFin),
  },
  {
    key: "valor",
    label: "Tarifa",
    align: "right",
    render: (fase) => pesos(fase.valor),
  },
  {
    key: "pagado",
    label: "Nómina",
    render: (fase) => (
      <EstadoPagoBadge pagado={fase.pagado} fechaPago={fase.fechaPago} />
    ),
  },
  {
    key: "evidencia",
    label: "Foto",
    align: "center",
    width: 64,
    render: (fase) =>
      fase.fotosEvidencia ? (
        <button
          type="button"
          className="btn btn-primary btn-sm"
          aria-label={`Ver evidencia de ${fase.cargoNombre}`}
          title="Ver evidencia"
          onClick={() =>
            onVerImagen({ path: fase.fotosEvidencia, fase: fase.cargoNombre })
          }
        >
          <Icon name="Image" size={16} />
        </button>
      ) : (
        <span title="Sin foto" aria-label="Sin foto">
          —
        </span>
      ),
  },
];

export const COLUMNAS_EXTRAS = [
  {
    key: "etiqueta",
    label: "Detalle / Encargado",
    wrap: true,
    minWidth: 180,
    render: (extra) => renderDosLineas(extra.etiqueta, extra.trabajadorNombre),
  },

  {
    key: "fecha",
    label: "Fecha",
    width: 90,
    render: (extra) => formatFechaCorta(extra.fecha),
  },

  {
    key: "valor",
    label: "Valor",
    align: "right",
    render: (extra) => pesos(extra.valor),
  },
  {
    key: "pagado",
    label: "Nómina",
    render: (extra) => (
      <EstadoPagoBadge
        pagado={extra.estaPagado()}
        fechaPago={extra.fechaPago}
      />
    ),
  },
];
