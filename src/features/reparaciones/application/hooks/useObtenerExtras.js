import { useQuery } from "@tanstack/react-query";
import { reparacionesRepository } from "../../infraestructure/reparacionesRepository";

export const useObtenerExtrasProceso = (procesoId) => {
  const query = useQuery({
    queryKey: ["extras-cofre", procesoId],
    queryFn: () => reparacionesRepository.getExtrasPorProceso(procesoId),
    enabled: procesoId != null,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return {
    extras: query.data ?? [],
    loading: query.isLoading,
    error: query.error,
    errorMessage: query.error?.message,
    refetch: query.refetch,
  };
};
