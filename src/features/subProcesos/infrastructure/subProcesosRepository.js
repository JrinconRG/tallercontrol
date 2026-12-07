import {
  getHistorialSubprocesosTrabajadorNoPagado,
  getInformacionSubprocesoActual,
  crearSubproceso,
  finalizarSubproceso,
} from "../service/subProcesosService";

import { historialSubprocesosNoPagadoMapper } from "../domain/mappers/historialSubprocesosNoPagadoMapper";
import { infoSubprocesoActualMapper } from "../domain/mappers/infoSubprocesoActual";
import { mapSupabaseError } from "../../../shared/errors/mapSupabaseError";
import { subProcesosErrorMap } from "./errors/subProcesosErrorMap";
import { historialPendientePagoMapper } from "../domain/mappers/historialPendientePagoMapper";

export const subProcesosRepository = {
  async createSubproceso(cargoId, procesoId, trabajadorId) {
    try {
      return await crearSubproceso(cargoId, procesoId, trabajadorId);
    } catch (error) {
      throw mapSupabaseError(error, subProcesosErrorMap);
    }
  },

  async finishSubproceso(data) {
    try {
      return await finalizarSubproceso(data);
    } catch (error) {
      throw mapSupabaseError(error, subProcesosErrorMap);
    }
  },

  obtenerHistorialSubprocesosPendientes: async () => {
    try {
      const data = await getHistorialSubprocesosTrabajadorNoPagado();
      return (data || []).map(historialPendientePagoMapper);
    } catch (error) {
      throw mapSupabaseError(error, subProcesosErrorMap);
    }
  },

  async getInfoSubprocesoActual() {
    try {
      const data = await getInformacionSubprocesoActual();
      return (data || []).map(infoSubprocesoActualMapper);
    } catch (error) {
      throw mapSupabaseError(error, subProcesosErrorMap);
    }
  },
};
