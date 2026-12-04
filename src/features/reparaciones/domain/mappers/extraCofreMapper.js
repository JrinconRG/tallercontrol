import { ExtraCofre } from "../entities/ExtraCofre";

export const extraCofreMapper = (row) =>
  new ExtraCofre({
    id: row.ext_id,
    procesoId: row.ext_proceso_id,
    codigoCofre: row.ext_codigo_cofre,
    tipo: row.ext_tipo,
    descripcion: row.ext_descripcion,
    etiqueta: row.etiqueta,
    trabajadorId: row.ext_trabajador_id,
    trabajadorNombre: row.trabajador_nombre,
    referenciaNombre: row.referencia,
    color: row.color,
    colorHex: row.colorhex,
    valor: Number(row.ext_valor ?? 0),
    fecha: row.ext_fecha,
    observaciones: row.ext_observaciones,
    pagado: row.ext_pagado,
    nominaId: row.ext_nomina_id,
    fechaPago: row.fecha_pago,
    nombreCliente: row.cliente_nombre,
    pedidoId: row.pedido_id,
  });
