import { obtenerIniciales } from "../../../../utils/ObtenerIniciales";
import { pesos } from "../../../../utils/formatearPesos";
import { formatFechaCorta } from "../../../../utils/formatearFechas";
import EstadoPagoBadge from "./EstadoPagoBadge";
import AccionesExtra from "./AccionesExtra";
import ColorBadge from "../../../../components/colorBadge/ColorBadge";

export const crearColumnasHistorial = ({
  confirmandoId,
  eliminando,
  onPedirConfirmacion,
  onCancelar,
  onEliminar,
}) => [
  {
    key: "fecha",
    label: "Fecha",
    width: 80,
    render: (x) => formatFechaCorta(x.fecha),
  },
  { key: "codigoCofre", label: "Código", width: 90 },
  { key: "referenciaNombre", label: "Referencia", width: 90 },
  { key: "etiqueta", label: "Detalle" },
  {
    key: "color",
    label: "Color",
    render: (row) =>
      row.color ? (
        <ColorBadge color={row.color} colorHex={row.colorHex} />
      ) : (
        "—"
      ),
  },
  {
    key: "nombreCliente",
    label: "Cliente",
    render: (x) =>
      x.estaAsignado() ? (
        x.nombreCliente
      ) : (
        <span className="extra-hist__sin-cliente">Sin asignar</span>
      ),
  },
  {
    key: "trabajadorNombre",
    label: "Trabajador",
    width: 220,
    render: (x) => (
      <span className="extra-trabajador">
        <span className="extra-avatar" aria-hidden="true">
          {obtenerIniciales(x.trabajadorNombre)}
        </span>
        {x.trabajadorNombre}
      </span>
    ),
  },
  {
    key: "valor",
    label: "Valor",
    align: "center",
    render: (x) => pesos(x.valor),
  },
  {
    key: "pagado",
    label: "Estado",
    align: "center",
    render: (x) => <EstadoPagoBadge extra={x} />,
  },
  {
    key: "acciones",
    label: "",
    align: "center",
    render: (x) => (
      <AccionesExtra
        extra={x}
        confirmando={confirmandoId === x.id}
        eliminando={eliminando}
        onPedirConfirmacion={onPedirConfirmacion}
        onCancelar={onCancelar}
        onEliminar={onEliminar}
      />
    ),
  },
];
