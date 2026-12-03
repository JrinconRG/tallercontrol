import { useMemo, useState } from "react";
import { filtrarExtras } from "../../presentation/components/filtrarExtras";
import { FILTRO_TODOS } from "../../presentation/components/constantes";

export function useFiltrosExtras(extras) {
  const [busqueda, setBusqueda] = useState("");
  const [tipo, setTipo] = useState(FILTRO_TODOS);
  const [estado, setEstado] = useState(FILTRO_TODOS);

  const filtrados = useMemo(
    () => filtrarExtras(extras, { busqueda, tipo, estado }),
    [extras, busqueda, tipo, estado],
  );

  const hayFiltros =
    busqueda.trim() !== "" || tipo !== FILTRO_TODOS || estado !== FILTRO_TODOS;

  const limpiar = () => {
    setBusqueda("");
    setTipo(FILTRO_TODOS);
    setEstado(FILTRO_TODOS);
  };

  return {
    busqueda,
    setBusqueda,
    tipo,
    setTipo,
    estado,
    setEstado,
    filtrados,
    hayFiltros,
    limpiar,
  };
}
