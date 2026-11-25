export const crearExtrasToParams = ({
  tipo,
  descripcion,
  trabajadorId,
  valor,
  procesoIds,
  observaciones,
}) => ({
  p_tipo: tipo,
  p_descripcion: descripcion?.trim() || null,
  p_trabajador_id: Number(trabajadorId),
  p_valor: Number(valor),
  p_proceso_ids: procesoIds.map(Number),
  p_observaciones: observaciones?.trim() || null,
});
