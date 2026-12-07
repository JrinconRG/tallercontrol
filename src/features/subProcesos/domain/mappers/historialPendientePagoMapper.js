import { HistorialPendientePago } from "../../domain/entities/historialPendientePago";

const parsearFotos = (dato) => {
  if (!dato) return [];

  if (Array.isArray(dato)) return dato;

  if (typeof dato === "object") return dato;

  if (typeof dato === "string" && !dato.startsWith("[")) {
    return [dato];
  }

  try {
    return JSON.parse(dato);
  } catch {
    return [dato];
  }
};

export const historialPendientePagoMapper = (row) =>
  new HistorialPendientePago({
    id: row.sub_id_subproceso,
    idProceso: row.sub_proceso_id,
    tipoRegistro: row.tipo_registro,

    trabajadorId: row.trabajador_id,
    trabajadorNombre: row.trabajador_nombre,
    trabajadorDocumento: row.t_numero_de_documento,

    codigoCofre: row.pro_codigo_cofre,
    referenciaCodigo: row.referencia_codigo,
    referenciaNombre: row.referencia_nombre,

    color: row.color_nombre,
    colorHex: row.color_hex,

    cargoNombre: row.cargo_nombre,

    fechaInicio: row.sub_fecha_inicio,
    fechaFin: row.sub_fecha_fin,
    duracion: row.duracion_reloj,
    duracionMinutos: row.sub_duracion_min,

    estado: row.sub_estado,
    pagado: row.sub_pagado,
    valor: row.valor_pagar,

    fotosEvidencia: parsearFotos(row.sub_fotos_evidencia),
  });
