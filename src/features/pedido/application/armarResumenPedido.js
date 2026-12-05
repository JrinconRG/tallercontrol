import { formatFechaCorta } from "../../../utils/formatearFechas";

export const armarResumenPedido = (pedido, grupos) => {
  const total = grupos.reduce((suma, grupo) => suma + grupo.cantidad, 0);

  const lineas = grupos.map(
    (grupo) =>
      `• ${grupo.cantidad} ${grupo.referencia} · ${grupo.colorNombre ?? "Sin color"} (${grupo.codigos.join(", ")})`,
  );

  return [
    `Pedido N° ${pedido.id} · ${pedido.clienteNombre}`,
    `Fecha: ${formatFechaCorta(pedido.fecha)}`,
    "",
    ...lineas,
    "",
    `Total: ${total} ${total === 1 ? "cofre" : "cofres"}`,
  ].join("\n");
};
