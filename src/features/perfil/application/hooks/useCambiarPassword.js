import { useMutation } from "@tanstack/react-query";
import { authRepository } from "../../../auth/infrastructure/authRepository";

export function useCambiarPassword() {
  const mutation = useMutation({
    mutationFn: ({ usuario, actual, nueva }) =>
      authRepository.cambiarPassword({ usuario, actual, nueva }),
  });

  return {
    cambiarPassword: mutation.mutateAsync,
    cambiando: mutation.isPending,
  };
}
