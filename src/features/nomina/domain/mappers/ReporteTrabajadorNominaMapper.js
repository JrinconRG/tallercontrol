export const ReporteTrabajadorNominaMapper = (data) => {
  const id = Number(data?.subproceso_id ?? 0);

  return {
    subprocesoId: id,
    tipoRegistro: id < 0 ? "extra" : "fase",

    nombreCompleto: data?.nombre_trabajador ?? "",
    codigoCofre: data?.codigo_cofre ?? "",

    faseNombre: data?.fase ?? "",
    referenciaNombre: data?.referencia_nombre ?? "",

    colorNombre: data?.color_nombre ?? null,
    colorHex: data?.color_hex ?? null,

    fechaInicio: data?.fecha_inicio ?? null,
    fechaFin: data?.fecha_fin ?? null,

    duracionMinutos: data?.duracion_minutos ?? 0,
    duracionReloj: data?.duracion_reloj ?? "00:00",

    estado: data?.estado ?? "",

    valorCalculado: Number(data?.valor_calculado ?? 0),

    pagado: data?.pagado ?? false,
    esPendiente: data?.es_pendiente ?? false,
  };
};
