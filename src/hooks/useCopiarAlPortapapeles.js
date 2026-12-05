import { useCallback, useEffect, useRef, useState } from "react";

export function useCopiarAlPortapapeles(duracionMs = 1800) {
  const [copiado, setCopiado] = useState(false);
  const temporizador = useRef(null);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const copiar = useCallback(
    async (texto) => {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      clearTimeout(temporizador.current);
      temporizador.current = setTimeout(() => setCopiado(false), duracionMs);
    },
    [duracionMs],
  );

  return { copiar, copiado };
}
