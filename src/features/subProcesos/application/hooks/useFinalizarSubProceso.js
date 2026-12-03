import { useMutation, useQueryClient } from "@tanstack/react-query";
import { subProcesosRepository } from "../../infrastructure/subProcesosRepository";

export const useFinalizarSubProceso = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (datos) => subProcesosRepository.finishSubproceso(datos),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["informacion-subProceso-actual"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["historial-subprocesos-pendientes"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["historial-procesos"],
        }),
        queryClient.invalidateQueries({ queryKey: ["procesos-gerente"] }),
      ]);
    },
  });
};
