import { useMutation, useQueryClient } from "@tanstack/react-query";
import { coloresRepository } from "../../infrastructure/coloresRepository";

export const useEliminarColor = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id }) => coloresRepository.eliminarColor({ id }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["colores"],
      });
    },
  });

  return {
    eliminarColor: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
    errorMessage: mutation.error?.message,
    reset: mutation.reset,
  };
};
