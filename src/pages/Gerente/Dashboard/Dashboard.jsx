import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useGetDetallesProcesoGerente } from "../../../features/procesos/application/hooks/useObtenerDetallesProcesoGerente";
import { useFiltrosDashboard } from "../../../features/procesos/application/hooks/useFiltrosDashboard";
import TarjetaProceso from "../../../features/procesos/presentation/components/TarjetaProceso";
import MostrarImagenesModal from "../../../components/mostrarImagenModal/MostrarImagenModal";
import Pagination from "../../../components/pagination/Pagination";
import SearchBar from "../../../components/ui/seachBar";
import Select from "../../../components/ui/select";
import "./Dashboard.css";

export default function Dashboard() {
  // Por cofre se guarda solo el id de la fase abierta
  const [fasesAbiertas, setFasesAbiertas] = useState({});
  const [modalFotos, setModalFotos] = useState(null);

  const { detallesProcesoGerente, loading, error, refetch, isFetching } =
    useGetDetallesProcesoGerente();

  const {
    filtros,
    setFiltro,
    limpiarFiltros,
    hayFiltrosActivos,
    opciones,
    datosFiltrados,
    datosPaginados,
    paginacion,
  } = useFiltrosDashboard(detallesProcesoGerente);

  const alternarFase = (procesoId, faseId) =>
    setFasesAbiertas((prev) => ({
      ...prev,
      [procesoId]: prev[procesoId] === faseId ? null : faseId,
    }));

  const abrirFotos = (fase) =>
    setModalFotos({ path: fase.fotosEvidencia, fase: fase.cargoNombre });

  if (loading) return <p>Cargando detalle...</p>;
  if (error) return <p>Error cargando datos</p>;

  return (
    <div className="page-content-dashboard">
      <div className="header-page">
        <h1 className="page-tittle">Panel Gerencial</h1>
        <p className="page-mini-info">Seguimiento de procesos en tiempo real</p>
      </div>

      <div className="filters-toolbar">
        <div className="filters-toolbar-row">
          <div className="filter-field filter-field--search">
            <label className="filter-label">Buscar</label>
            <SearchBar
              value={filtros.search}
              onChange={(v) => setFiltro("search", v)}
              placeholder="Código o referencia..."
            />
          </div>

          <div className="filter-field">
            <label className="filter-label">Referencia</label>
            <Select
              value={filtros.referencia}
              onChange={(v) => setFiltro("referencia", v)}
              options={opciones.referencias}
              placeholder="Todas"
            />
          </div>

          <div className="filter-field">
            <label className="filter-label">Estado</label>
            <Select
              value={filtros.estado}
              onChange={(v) => setFiltro("estado", v)}
              options={opciones.estados}
              placeholder="Todos"
            />
          </div>

          <div className="filter-field">
            <label className="filter-label">Color</label>
            <Select
              value={filtros.color}
              onChange={(v) => setFiltro("color", v)}
              options={opciones.colores}
              placeholder="Todos"
            />
          </div>

          <div className="filter-field">
            <label className="filter-label">Ordenar por</label>
            <Select
              value={filtros.orden}
              onChange={(v) => setFiltro("orden", v)}
              options={opciones.orden}
              placeholder="Ordenar por..."
            />
          </div>

          {hayFiltrosActivos && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={limpiarFiltros}
            >
              Limpiar filtros
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Actualizando..." : "Actualizar"}
          </button>
        </div>

        <div className="filters-summary">
          Mostrando {datosPaginados.length} de {datosFiltrados.length} proceso
          {datosFiltrados.length !== 1 ? "s" : ""}
        </div>
      </div>

      <div className="page-content-dashboard-grid">
        {datosPaginados.map((proceso) => (
          <TarjetaProceso
            key={proceso.id}
            proceso={proceso}
            faseAbiertaId={fasesAbiertas[proceso.id]}
            onAlternarFase={alternarFase}
            onVerFotos={abrirFotos}
          />
        ))}
      </div>

      <Pagination
        totalItems={datosFiltrados.length}
        limit={paginacion.limit}
        page={paginacion.page}
        onPageChange={paginacion.setPage}
        onLimitChange={paginacion.setLimit}
      />

      <MostrarImagenesModal
        isOpen={Boolean(modalFotos?.path?.length)}
        path={modalFotos?.path}
        fase={modalFotos?.fase}
        onClose={() => setModalFotos(null)}
      />

      <Outlet />
    </div>
  );
}
