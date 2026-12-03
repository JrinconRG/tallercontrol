import { useState } from "react";

export function useSeleccionSet() {
  const [seleccion, setSeleccion] = useState(() => new Set());

  const alternar = (id) =>
    setSeleccion((prev) => {
      const sig = new Set(prev);
      if (sig.has(id)) sig.delete(id);
      else sig.add(id);
      return sig;
    });

  const alternarVarios = (items, completa) =>
    setSeleccion((prev) => {
      const sig = new Set(prev);
      items.forEach((item) => {
        if (completa) sig.delete(item.id);
        else sig.add(item.id);
      });
      return sig;
    });

  const limpiar = () => setSeleccion(new Set());

  return { seleccion, alternar, alternarVarios, limpiar };
}
