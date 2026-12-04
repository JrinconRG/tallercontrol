export const filtrarProcesos = (historial, { busqueda, estadoPago }) => {
  const term = busqueda.trim().toLowerCase();

  return historial.filter((proceso) => {
    const coincideBusqueda =
      !term ||
      [proceso.codigoCofre, proceso.referenciaNombre, proceso.asignado].some(
        (campo) => (campo || "").toLowerCase().includes(term),
      );

    const coincidePago =
      !estadoPago || proceso.obtenerEstadoPago() === estadoPago;

    return coincideBusqueda && coincidePago;
  });
};
