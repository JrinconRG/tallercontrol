import { reparacionesErrorMap } from "./errors/reparacionesErrorMap";
import { mapSupabaseError } from "../../../shared/errors/mapSupabaseError";
import { crearExtrasToParams } from "../domain/mappers/extraCrearReparacionMapper";
import { extraCofreMapper } from "../domain/mappers/extraCofreMapper";
import {
  obtenerExtrasPorProceso,
  crearExtrasEnLote,
  eliminarExtra,
  obtenerTodosLosExtras,
} from "../service/reparacionesService";
export const reparacionesRepository = {
  async getExtrasPorProceso(procesoId) {
    try {
      const data = await obtenerExtrasPorProceso(procesoId);
      return (data || []).map(extraCofreMapper);
    } catch (error) {
      throw mapSupabaseError(error, reparacionesErrorMap);
    }
  },
  async getTodos() {
    try {
      const data = await obtenerTodosLosExtras();
      return (data || []).map(extraCofreMapper);
    } catch (error) {
      throw mapSupabaseError(error, reparacionesErrorMap);
    }
  },

  async crearEnLote(datos) {
    try {
      return await crearExtrasEnLote(crearExtrasToParams(datos));
    } catch (error) {
      throw mapSupabaseError(error, reparacionesErrorMap);
    }
  },

  async eliminar(extraId) {
    try {
      const borrados = await eliminarExtra(extraId);
      if (!borrados?.length) {
        throw new NotFoundError(
          "No se encontró el registro, o ya fue pagado y no se puede eliminar.",
        );
      }
    } catch (error) {
      throw mapSupabaseError(error, reparacionesErrorMap);
    }
  },
};
