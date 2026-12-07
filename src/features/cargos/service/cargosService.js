import { supabase } from "../../../lib/supabase";

export const obtenerCargos = async () => {
  const { data, error } = await supabase.from("vw_cargos_activos").select("*");
  if (error) throw error;
  return data;
};

export const crearCargo = async ({ nombre, descripcion }) => {
  const { data, error } = await supabase.rpc("sp_crear_cargo", {
    p_nombre: nombre,
    p_descripcion: descripcion ?? null,
  });
  if (error) throw error;
  return data;
};

export const eliminarCargo = async ({ id }) => {
  const { error } = await supabase.rpc("sp_eliminar_cargo", { p_cargo_id: id });
  if (error) throw error;
  return true;
};

export const reordenarCargos = async ({ ids }) => {
  const { error } = await supabase.rpc("sp_reordenar_cargos", {
    p_orden: ids,
  });
  if (error) throw error;
  return true;
};
