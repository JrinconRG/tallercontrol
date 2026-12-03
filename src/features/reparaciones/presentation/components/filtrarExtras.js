import { FILTRO_TODOS } from "./constantes";

export const filtrarExtras = (extras, { busqueda, tipo, estado }) => {
  const q = busqueda.trim().toLowerCase();

  return extras.filter((extra) => {
    if (tipo !== FILTRO_TODOS && extra.tipo !== tipo) return false;
    if (estado === "pendiente" && extra.estaPagado()) return false;
    if (estado === "pagado" && !extra.estaPagado()) return false;
    if (!q) return true;

    return [
      extra.codigoCofre,
      extra.trabajadorNombre,
      extra.etiqueta,
      extra.nombreCliente,
    ].some((texto) =>
      String(texto ?? "")
        .toLowerCase()
        .includes(q),
    );
  });
};
