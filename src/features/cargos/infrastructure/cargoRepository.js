import {
  obtenerCargos,
  crearCargo,
  eliminarCargo,
  reordenarCargos,
} from "../service/cargosService";
import { cargoMapper } from "../domain/mappers/cargoMapper";
import { mapSupabaseError } from "../../../shared/errors/mapSupabaseError";
import { cargosErrorMap } from "./errors/cargosErrorMap";

export const cargoRepository = {
  async getCargos() {
    try {
      const data = await obtenerCargos();
      return (data || []).map(cargoMapper);
    } catch (error) {
      throw mapSupabaseError(error, cargosErrorMap);
    }
  },
  async crearCargo({ nombre, descripcion }) {
    try {
      const data = await crearCargo({ nombre, descripcion });
      const registro = Array.isArray(data) ? data[0] : data;
      return cargoMapper(registro);
    } catch (error) {
      throw mapSupabaseError(error, cargosErrorMap);
    }
  },
  async eliminarCargo({ id }) {
    try {
      await eliminarCargo({ id });
      return true;
    } catch (error) {
      throw mapSupabaseError(error, cargosErrorMap);
    }
  },
  async reordenarCargos({ ids }) {
    try {
      await reordenarCargos({ ids });
      return true;
    } catch (error) {
      throw mapSupabaseError(error, cargosErrorMap);
    }
  },
};
