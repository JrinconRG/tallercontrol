import ColorBadge from "../../../../components/colorBadge/ColorBadge";

export const COLUMNAS_PEDIDO = [
  {
    key: "referencia",
    label: "Referencia",
    wrap: true,
    minWidth: 130,
    render: (grupo) =>
      grupo.primeroDeReferencia ? (
        <strong className="pedido-referencia">{grupo.referencia}</strong>
      ) : (
        // Oculta a la vista, pero un lector de pantalla sigue leyéndola
        <span className="pedido-referencia-repetida">{grupo.referencia}</span>
      ),
  },
  {
    key: "colorNombre",
    label: "Color",
    render: (grupo) =>
      grupo.colorNombre ? (
        <ColorBadge color={grupo.colorNombre} colorHex={grupo.colorHex} />
      ) : (
        <span className="text-muted">Sin color</span>
      ),
  },
  { key: "cantidad", label: "Cant.", align: "center", width: 64 },
  {
    key: "codigos",
    label: "Códigos",
    wrap: true,
    minWidth: 180,
    render: (grupo) => (
      <span className="pedido-codigos">{grupo.codigos.join(", ")}</span>
    ),
  },
];
