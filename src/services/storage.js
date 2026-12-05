import { supabase } from "../lib/supabase";
import { ValidationError } from "../shared/errors/ValidationError";
import { mapSupabaseError } from "../shared/errors/mapSupabaseError";

export async function subirEvidencia(file, path) {
  try {
    const { data: empresaId, error: empresaError } =
      await supabase.rpc("get_empresa_id");

    if (empresaError || !empresaId) {
      throw new ValidationError("Usuario no autenticado", {
        cause: empresaError,
      });
    }

    const { data, error } = await supabase.storage
      .from("evidencias-subprocesos")
      .upload(`${empresaId}/${path}`, file, {
        cacheControl: "3600",
        upsert: true,
      });

    if (error) throw error;
    return data.path;
  } catch (error) {
    throw mapSupabaseError(error);
  }
}

export const getImageUrl = async (path) => {
  if (!path) return null;

  try {
    const { data, error } = await supabase.storage
      .from("evidencias-subprocesos")
      .createSignedUrl(path, 60);

    if (error) throw error;
    return data?.signedUrl ?? null;
  } catch (error) {
    console.error("storage:", error);

    throw mapSupabaseError(error);
  }
};
