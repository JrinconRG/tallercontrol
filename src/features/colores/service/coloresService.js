import { supabase } from "../../../lib/supabase";

export async function obtenerColores() {
  const { data, error } = await supabase.from("vw_colores").select("*");
  if (error) {
    throw error;
  }
  return data;
}

export async function crearColor({ nombre, hex }) {
  const { error } = await supabase.rpc("sp_crear_color", {
    p_nombre: nombre,
    p_hex: hex,
  });
  if (error) throw error;

  return { nombre, hex };
}

export async function eliminarColorsito({ id }) {
  const { error } = await supabase.rpc("sp_eliminar_color", {
    p_color_id: id,
  });
  if (error) throw error;
  return true;
}
