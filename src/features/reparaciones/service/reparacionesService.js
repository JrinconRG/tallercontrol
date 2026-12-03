import { supabase } from "../../../lib/supabase";
// Extras (reparación / empaque / otro) de un cofre, para el drawer del historial.

export async function obtenerExtrasPorProceso(procesoId) {
  const { data, error } = await supabase
    .from("vw_extras_cofre")
    .select("*")
    .eq("ext_proceso_id", procesoId)
    .order("ext_fecha", { ascending: false });

  if (error) throw error;
  return data;
}

export async function obtenerTodosLosExtras() {
  const { data, error } = await supabase
    .from("vw_extras_cofre")
    .select("*")
    .order("ext_fecha", { ascending: false })
    .order("ext_id", { ascending: false });

  if (error) throw error;
  return data;
}

export async function crearExtrasEnLote(params) {
  const { data, error } = await supabase.rpc("fn_crear_extras", params);

  if (error) throw error;
  return data; // cantidad de filas creadas
}

export async function eliminarExtra(extraId) {
  const { data, error } = await supabase
    .from("tbl_extras_cofre")
    .delete()
    .eq("ext_id", extraId)
    .eq("ext_pagado", false)
    .select("ext_id");

  if (error) throw error;
  return data; // vacío si no existía o ya estaba pagado
}
