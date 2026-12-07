import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cargoRepository } from "../../infrastructure/cargoRepository";

export const useCrearCargo = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ nombre, descripcion }) =>
      cargoRepository.crearCargo({ nombre, descripcion }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["cargos"] });
    },
  });

  return {
    crearCargo: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
    errorMessage: mutation.error?.message || "Error al crear el cargo",
  };
};
