import { supabase } from "../../../lib/supabase";
import { ValidationError } from "../../../shared/errors/ValidationError";
import { mapSupabaseError } from "../../../shared/errors/mapSupabaseError";
import { authErrorMap, cambioPasswordErrorMap } from "./errors/authErrorMap";

export const authRepository = {
  async login(correo, password) {
    try {
      const email = correo.trim().toLowerCase();

      //Autentica en Supabase Auth
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({ email, password });

      if (authError) throw authError;

      //carga el perfil del usuario en la app

      const { data: perfiles, error: perfilError } = await supabase.rpc(
        "obtener_perfil_actual",
      );
      if (perfilError) throw perfilError;

      const perfil = Array.isArray(perfiles) ? perfiles[0] : null;
      if (!perfil) {
        // Autenticó en Auth pero no tiene perfil activo en la app
        await supabase.auth.signOut();
        throw new ValidationError(
          "Tu cuenta no tiene acceso al sistema. Contacta al administrador",
        );
      }

      return {
        user: {
          u_id: perfil.u_id,
          u_nombre: perfil.u_nombre,
          u_usuario: perfil.u_usuario,
          u_rol: perfil.u_rol,
          u_empresa_id: perfil.u_empresa_id,
          empresa_nombre: perfil.empresa_nombre,
        },
        authUserId: authData.user.id,
        email: authData.user.email,
      };
    } catch (error) {
      throw mapSupabaseError(error, authErrorMap);
    }
  },

  async cerrarTodasLasSesiones() {
    const { error } = await supabase.auth.signOut({ scope: "global" });
    if (error) {
      throw mapSupabaseError(error, authErrorMap);
    }
  },
  async cambiarPassword({ actual, nueva }) {
    try {
      const {
        data: { user },
        error: sesionError,
      } = await supabase.auth.getUser();
      if (sesionError) throw sesionError;
      if (!user?.email) {
        throw new ValidationError(
          "Tu sesión no es válida. Inicia sesión de nuevo",
        );
      }

      // Reautentica
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: actual,
      });
      if (authError) throw authError;

      const { error } = await supabase.auth.updateUser({ password: nueva });
      if (error) throw error;
    } catch (error) {
      throw mapSupabaseError(error, cambioPasswordErrorMap);
    }
  },

  async logout() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      throw mapSupabaseError(error, authErrorMap);
    }
  },
};
