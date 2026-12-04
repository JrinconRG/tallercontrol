import { Proceso } from "../entities/Proceso";
import { SubProceso } from "../../../subProcesos/domain/entities/SubProceso";
import { extraCofreMapper } from "../../../reparaciones/domain/mappers/extraCofreMapper";
export const historialProcesosMapper = (data) => {
  // Manejamos si viene un solo objeto o un array
  const items = Array.isArray(data) ? data : [data];

  return items.map((item) => {
    return new Proceso({
      id: item.pro_id_proceso,
      codigoCofre: item.pro_codigo_cofre,
      estado: item.pro_estado,
      fechaInicio: item.pro_fecha_inicio,
      fechaFin: item.pro_fecha_fin,
      referenciaNombre: item.rc_nombre,
      referenciaCodigoNombre: item.rc_codigo,
      totalAcumulado: item.total_acumulado,
      color: item.color_nombre,
      colorHex: item.color_hex,

      asignado: item.asignado_a,
      pagado: item.pro_pagado,
      extras: (item.extras ?? []).map(extraCofreMapper),
      totalExtras: Number(item.total_extras ?? 0),
      detalleSubprocesos: item.detalle_subprocesos.map(
        (sub) =>
          new SubProceso({
            id: sub.sub_id,
            idProceso: sub.proceso_id,
            trabajadorNombreCompleto: sub.trabajador,
            cargoNombre: sub.fase,
            ordenProceso: sub.orden,
            valor: sub.valor,
            fechaInicio: sub.fecha_inicio,
            fechaFin: sub.fecha_fin,
            duracion: sub.duracion,
            fotosEvidencia: sub.foto,
            pagado: sub.pagado,
            nominaId: sub.nomina_id,
            fechaPago: sub.fecha_pago,
            // Asumimos estado por la fecha_fin si el JSON no lo trae
            estado: sub.fecha_fin ? "finalizado" : "en_proceso",
          }),
      ),
    });
  });
};
