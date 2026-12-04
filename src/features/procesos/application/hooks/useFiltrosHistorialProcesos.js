import { useState, useMemo, useCallback } from "react";
import { filtrarProcesos } from "./filtrarProcesos";

const FILTROS_INICIALES = {
  busqueda: "",
  estadoPago: "",
};

export function useFiltrosHistorialProcesos(historial = [], limitInicial = 10) {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(limitInicial);

  // Cambia un filtro y vuelve a la página 1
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

  // ---------- Filtrado ----------
  const datosFiltrados = useMemo(
    () => filtrarProcesos(historial, filtros),
    [historial, filtros],
  );

  // ---------- Paginación ----------
  const totalItems = datosFiltrados.length;
  const totalPaginas = Math.max(1, Math.ceil(totalItems / limit));
  const paginaActual = Math.min(page, totalPaginas);

  const datosPaginados = useMemo(() => {
    const offset = (paginaActual - 1) * limit;
    return datosFiltrados.slice(offset, offset + limit);
  }, [datosFiltrados, paginaActual, limit]);

  const hayFiltrosActivos = Boolean(
    filtros.busqueda.trim() || filtros.estadoPago,
  );

  return {
    filtros,
    setFiltro,
    limpiarFiltros,
    hayFiltrosActivos,
    datosFiltrados,
    datosPaginados,
    totalItems,
    paginacion: { page: paginaActual, limit, setPage, setLimit: cambiarLimit },
  };
}
