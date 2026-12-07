import { mapColor } from "../domain/mappers/colorMapper.js";
import { mapSupabaseError } from "../../../shared/errors/mapSupabaseError";
import { coloresErrorMap } from "./errors/coloresErrorMap.js";

import {
  obtenerColores,
  crearColor,
  eliminarColorsito,
} from "../service/coloresService.js";

export const coloresRepository = {
  async getColores() {
    try {
      const data = await obtenerColores();
      return (data || []).map(mapColor);
    } catch (error) {
      throw mapSupabaseError(error, coloresErrorMap);
    }
  },
  async crearColor({ nombre, hex }) {
    try {
      const data = await crearColor({ nombre, hex });
      return mapColor(data);
    } catch (error) {
      throw mapSupabaseError(error, coloresErrorMap);
    }
  },
  async eliminarColor({ id }) {
    try {
      await eliminarColorsito({ id });
      return true;
    } catch (error) {
      throw mapSupabaseError(error, coloresErrorMap);
    }
  },
};
