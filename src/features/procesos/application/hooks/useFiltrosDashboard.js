import { useState, useMemo, useCallback } from "react";
import { ordenarPorActividad } from "../../../../utils/ordenarPorActividad";

const FILTROS_INICIALES = {
  search: "",
  referencia: "",
  estado: "",
  color: "",
  orden: "recent",
};

export const OPCIONES_ORDEN = [
  { value: "recent", label: "Más recientes primero" },
  { value: "oldest", label: "Más antiguos primero" },
];

// Convierte una lista de valores en opciones únicas para un <Select>
const aOpciones = (valores) =>
  [...new Set(valores)]
    .filter(Boolean)
    .map((valor) => ({ value: valor, label: valor }));

export function useFiltrosDashboard(procesos = [], limitInicial = 10) {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(limitInicial);

  // Cambia un filtro y vuelve a la página 1 (reemplaza el useEffect anterior)
  const setFiltro = useCallback((campo, valor) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }));
    setPage(1);
  }, []);

  const cambiarLimit = useCallback((nuevoLimit) => {
    setLimit(nuevoLimit);
    setPage(1);
  }, []);

  const limpiarFiltros = useCallback(() => {
    setFiltros(FILTROS_INICIALES);
    setPage(1);
  }, []);

  // ---------- Opciones de los selects ----------
  const opciones = useMemo(() => {
    const colores = new Map();
    procesos.forEach((p) => {
      if (p.color && !colores.has(p.color)) colores.set(p.color, p.colorHex);
    });

    return {
      referencias: aOpciones(procesos.map((p) => p.referenciaNombre?.trim())),
      estados: aOpciones(procesos.map((p) => p.obtenerEstadoDetallado())),
      colores: [...colores.entries()].map(([nombre, hex]) => ({
        value: nombre,
        label: nombre,
        color: hex,
      })),
      orden: OPCIONES_ORDEN,
    };
  }, [procesos]);

  // ---------- Filtrado + orden ----------
  const datosFiltrados = useMemo(() => {
    const term = filtros.search.trim().toLowerCase();

    const filtrados = procesos.filter((p) => {
      const matchSearch =
        !term ||
        (p.codigoCofre || "").toLowerCase().includes(term) ||
        (p.referenciaNombre || "").toLowerCase().includes(term);

      const matchReferencia =
        !filtros.referencia ||
        p.referenciaNombre?.trim() === filtros.referencia.trim();

      const matchEstado =
        !filtros.estado || p.obtenerEstadoDetallado() === filtros.estado;

      const matchColor = !filtros.color || p.color === filtros.color;

      return matchSearch && matchReferencia && matchEstado && matchColor;
    });

    return ordenarPorActividad(filtrados, filtros.orden);
  }, [procesos, filtros]);

  // ---------- Paginación ----------
  const datosPaginados = useMemo(() => {
    const offset = (page - 1) * limit;
    return datosFiltrados.slice(offset, offset + limit);
  }, [datosFiltrados, page, limit]);

  const hayFiltrosActivos =
    Boolean(
      filtros.search || filtros.referencia || filtros.estado || filtros.color,
    ) || filtros.orden !== FILTROS_INICIALES.orden;

  return {
    filtros,
    setFiltro,
    limpiarFiltros,
    hayFiltrosActivos,
    opciones,
    datosFiltrados,
    datosPaginados,
    paginacion: { page, limit, setPage, setLimit: cambiarLimit },
  };
}
