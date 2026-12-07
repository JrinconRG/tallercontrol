import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cargoRepository } from "../../infrastructure/cargoRepository";

export const useReordenarCargos = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ ids }) => cargoRepository.reordenarCargos({ ids }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["cargos"] });
    },
  });

  return {
    reordenarCargos: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
    errorMessage: mutation.error?.message || "Error al reordenar los cargos",
  };
};
