import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reparacionesRepository } from "../../infraestructure/reparacionesRepository";

export const useEliminarExtra = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (extraId) => reparacionesRepository.eliminar(extraId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["extras-cofre"] }),
        queryClient.invalidateQueries({
          queryKey: ["historial-subprocesos-pendientes"],
        }),
      ]);
    },
  });

  return {
    eliminarExtra: mutation.mutateAsync,
    eliminando: mutation.isPending,
  };
};
