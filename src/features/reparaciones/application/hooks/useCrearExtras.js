import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reparacionesRepository } from "../../infraestructure/reparacionesRepository";

export const useCrearExtras = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (datos) => reparacionesRepository.crearEnLote(datos),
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
    crearExtras: mutation.mutateAsync,
    creando: mutation.isPending,
    reset: mutation.reset,
  };
};
