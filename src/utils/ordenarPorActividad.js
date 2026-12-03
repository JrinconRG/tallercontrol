export function ordenarPorActividad(procesos, orden = "recent") {
  const direccion = orden === "recent" ? -1 : 1;

  // Se calcula una sola vez por proceso
  return procesos
    .map((proceso) => ({
      proceso,
      actividad: proceso.obtenerUltimaActividad(),
    }))
    .sort((a, b) => {
      const diff = a.actividad - b.actividad;
      return diff !== 0
        ? diff * direccion
        : (a.proceso.id - b.proceso.id) * direccion; // desempate estable
    })
    .map(({ proceso }) => proceso);
}
