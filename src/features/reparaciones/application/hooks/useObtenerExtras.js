import { useQuery } from "@tanstack/react-query";
import { reparacionesRepository } from "../../infraestructure/reparacionesRepository";

export const useObtenerExtras = () => {
  const query = useQuery({
    queryKey: ["extras-cofre", "todos"],
    queryFn: () => reparacionesRepository.getTodos(),
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return {
    extras: query.data ?? [],
    loading: query.isLoading,
    error: query.error,
    errorMessage: query.error?.message,
  };
};
