import { ProcesoRepository } from "../../infrastructure/procesoRepository";
import { useQuery } from "@tanstack/react-query";

export const useGetDetallesProcesoGerente = () => {
  const query = useQuery({
    queryKey: ["procesos-gerente"],
    queryFn: () => ProcesoRepository.getDetallesProcesosGerente(),
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchInterval: 30_000, // se actualiza solo cada 30 s
    refetchIntervalInBackground: false, // no consulta si la pestaña está oculta
    staleTime: 0,
  });

  return {
    detallesProcesoGerente: query.data ?? [],
    loading: query.isLoading,
    error: query.error,
    errorMessage: query.error?.message,
    refetch: query.refetch,
    isFetching: query.isFetching, // útil para mostrar "Actualizando..."
  };
};
