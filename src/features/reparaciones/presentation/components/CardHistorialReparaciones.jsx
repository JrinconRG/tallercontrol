import { useMemo, useState } from "react";
import Table from "../../../../components/Table/Table";
import Pagination from "../../../../components/pagination/Pagination";
import SearchBar from "../../../../components/ui/seachBar";
import { usePagination } from "../../../../hooks/usePagination";
import { useToast } from "../../../../hooks/useToast";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { useObtenerExtras } from "../../application/hooks/useObtenerExtras";
import { useEliminarExtra } from "../../application/hooks/useEliminarExtras";
import FiltroChips from "./FiltroChips";
import ResumenPendientes from "./ResumenPendientes";
import { crearColumnasHistorial } from "./columnasHistorialExtras";
import { useFiltrosExtras } from "../../application/hooks/useFiltrosExtras";
import { FILAS_POR_PAGINA, FILTROS_ESTADO, FILTROS_TIPO } from "./constantes";
import "./Reparaciones.css";
import Card from "../../../../components/card/Card";
export default function CardHistorialReparaciones() {
  const { showSuccess, showError } = useToast();
  const { extras, loading, error, refetch } = useObtenerExtras();
  const { eliminarExtra, eliminando } = useEliminarExtra();
  const [confirmandoId, setConfirmandoId] = useState(null);

  const filtros = useFiltrosExtras(extras);
  const {
    page,
    limit,
    totalItems,
    paginatedData,
    setPage,
    setLimit,
    resetPage,
  } = usePagination(filtros.filtrados, FILAS_POR_PAGINA);

  // Cada cambio de filtro vuelve a la página 1
  const conReset = (setter) => (valor) => {
    setter(valor);
    resetPage();
  };

  const resumen = useMemo(() => {
    const pendientes = extras.filter((x) => !x.estaPagado());
    return {
      cantidad: pendientes.length,
      total: pendientes.reduce((acc, x) => acc + x.valor, 0),
    };
  }, [extras]);

  const borrar = async (extra) => {
    try {
      await eliminarExtra(extra.id);
      showSuccess("Registro eliminado");
      // Si era el único registro de la página, evita quedar en una página vacía
      if (paginatedData.length === 1) resetPage();
    } catch (err) {
      showError(getAppErrorMessage(err));
    } finally {
      setConfirmandoId(null);
    }
  };

  const columnas = useMemo(
    () =>
      crearColumnasHistorial({
        confirmandoId,
        eliminando,
        onPedirConfirmacion: setConfirmandoId,
        onCancelar: () => setConfirmandoId(null),
        onEliminar: borrar,
      }),
    // borrar se recrea en cada render; las dependencias reales son estas
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [confirmandoId, eliminando],
  );

  const renderContenido = () => {
    if (loading) {
      return <p className="extra-card__vacio">Cargando historial…</p>;
    }

    if (error) {
      return (
        <div className="extra-card__vacio" role="alert">
          <p>{getAppErrorMessage(error)}</p>
          <button type="button" onClick={() => refetch()}>
            Reintentar
          </button>
        </div>
      );
    }

    if (extras.length === 0) {
      return (
        <p className="extra-card__vacio">Aún no hay registros de extras.</p>
      );
    }

    if (totalItems === 0) {
      return (
        <div className="extra-card__vacio">
          <p>No hay registros con esos filtros.</p>
          {filtros.hayFiltros && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                filtros.limpiar();
                resetPage();
              }}
            >
              Limpiar filtros
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="extra-hist__tabla">
        <Table columns={columnas} data={paginatedData} rowKey="id" />
        <Pagination
          totalItems={totalItems}
          limit={limit}
          page={page}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    );
  };

  return (
    <div className="extra-hist">
      <ResumenPendientes total={resumen.total} cantidad={resumen.cantidad} />

      <Card className="extra-hist-card">
        <div className="extra-hist__contenido">
          <SearchBar
            value={filtros.busqueda}
            onChange={conReset(filtros.setBusqueda)}
            placeholder="Buscar por cofre, trabajador o detalle"
          />
          <div className="extra-hist__filtros">
            <FiltroChips
              label="Filtrar por tipo"
              opciones={FILTROS_TIPO}
              valor={filtros.tipo}
              onChange={conReset(filtros.setTipo)}
            />
            <FiltroChips
              label="Filtrar por estado"
              opciones={FILTROS_ESTADO}
              valor={filtros.estado}
              onChange={conReset(filtros.setEstado)}
            />
          </div>

          {renderContenido()}
        </div>
      </Card>
    </div>
  );
}
