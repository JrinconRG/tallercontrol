import { useMutation, useQueryClient } from "@tanstack/react-query";
import { coloresRepository } from "../../infrastructure/coloresRepository";

export const useCrearColor = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ nombre, hex }) =>
      coloresRepository.crearColor({ nombre, hex }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["colores"],
      });
    },
  });

  return {
    crearColor: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
    errorMessage: mutation.error?.message,
    reset: mutation.reset,
  };
};
