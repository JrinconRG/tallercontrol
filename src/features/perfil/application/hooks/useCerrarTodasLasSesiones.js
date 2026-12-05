import { useMutation } from "@tanstack/react-query";
import { authRepository } from "../../../auth/infrastructure/authRepository";
import { useAuthStore } from "../../../../stores/authStore";

export function useCerrarTodasLasSesiones() {
  const clearSession = useAuthStore((s) => s.clearSession);

  const mutation = useMutation({
    mutationFn: () => authRepository.cerrarTodasLasSesiones(),
    onSuccess: clearSession,
  });

  return {
    cerrarTodas: mutation.mutateAsync,
    cerrando: mutation.isPending,
  };
}
