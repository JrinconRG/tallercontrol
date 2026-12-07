import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cargoRepository } from "../../infrastructure/cargoRepository";

export const useEliminarCargo = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id }) => cargoRepository.eliminarCargo({ id }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["cargos"] });
    },
  });

  return {
    eliminarCargo: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
    errorMessage: mutation.error?.message || "Error al eliminar el cargo",
  };
};
