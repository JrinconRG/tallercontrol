import { useCallback, useState } from "react";
import { useObtenerHistorialProcesos } from "../../../application/hooks/useObtenerHistorialProcesos";
import { useFiltrosHistorialProcesos } from "../../../application/hooks/useFiltrosHistorialProcesos";
import { getAppErrorMessage } from "../../../../../shared/errors/getAppErrorMessage";
import Table from "../../../../../components/Table/Table";
import TableHeader from "../../../../../components/Table/TableHeader";
import Card from "../../../../../components/card/Card";
import Pagination from "../../../../../components/pagination/Pagination";
import EstadoTabla from "../../../../../components/estadoTabla/EstadoTabla";
import MostrarImagenesModal from "../../../../../components/mostrarImagenModal/MostrarImagenModal";
import DrawerDetalleCofre from "../../components/Historial/DrawerDetalleCofre";
import { COLUMNAS_HISTORIAL } from "../../components/Historial/columnasHistorialGerente";
import "../../../../../pages/Trabajador/Historial/Historial.css";

export const IMAGEN_VACIA = { path: null, fase: "" };

export const OPCIONES_PAGO = [
  { label: "Todos los pagos", value: "" },
  { label: "Pagado", value: "pagado" },
  { label: "Parcial", value: "parcial" },
  { label: "Pendiente", value: "pendiente" },
];

export default function HistorialGerente() {
  const { historial, loading, error, refetch } = useObtenerHistorialProcesos();
  const {
    filtros,
    setFiltro,
    limpiarFiltros,
    hayFiltrosActivos,
    datosPaginados,
    totalItems,
    paginacion,
  } = useFiltrosHistorialProcesos(historial);

  const [procesoDetalle, setProcesoDetalle] = useState(null);
  const [imagenSeleccionada, setImagenSeleccionada] = useState(IMAGEN_VACIA);

  // Estables para que el drawer y el modal no re-registren sus listeners
  const cerrarDetalle = useCallback(() => setProcesoDetalle(null), []);
  const cerrarImagen = useCallback(
    () => setImagenSeleccionada(IMAGEN_VACIA),
    [],
  );

  const crearVacio = () => {
    if (totalItems > 0) return null;
    if (!hayFiltrosActivos) return <p>Aún no hay cofres finalizados.</p>;
    return (
      <>
        <p>Ningún cofre coincide con los filtros.</p>
        <button
          type="button"
          className="btn btn-ghost "
          onClick={limpiarFiltros}
        >
          Limpiar filtros
        </button>
      </>
    );
  };

  return (
    <div className="page-content-historial">
      <div className="header-page">
        <h1 className="page-tittle">Historial de Cofres Finalizados</h1>
        <p className="page-mini-info">
          Auditoría de mano de obra y tiempos de producción
        </p>
      </div>

      <Card className="card-historial">
        <TableHeader
          searchValue={filtros.busqueda}
          onSearchChange={(valor) => setFiltro("busqueda", valor)}
          filters={[
            {
              name: "estadoPago",
              value: filtros.estadoPago,
              onChange: (valor) => setFiltro("estadoPago", valor),
              options: OPCIONES_PAGO,
            },
          ]}
        />

        <EstadoTabla
          cargando={loading}
          error={error ? getAppErrorMessage(error) : null}
          onReintentar={refetch}
          vacio={crearVacio()}
          textoCargando="Cargando historial…"
        >
          <Table
            tableClassName="historial-table"
            columns={COLUMNAS_HISTORIAL}
            data={datosPaginados}
            rowKey="id"
            onRowClick={setProcesoDetalle}
          />
          <Pagination
            totalItems={totalItems}
            limit={paginacion.limit}
            page={paginacion.page}
            onPageChange={paginacion.setPage}
            onLimitChange={paginacion.setLimit}
          />
        </EstadoTabla>
      </Card>

      {procesoDetalle && (
        <DrawerDetalleCofre
          proceso={procesoDetalle}
          onCerrar={cerrarDetalle}
          onVerImagen={setImagenSeleccionada}
        />
      )}

      <MostrarImagenesModal
        isOpen={Boolean(imagenSeleccionada.path)}
        path={imagenSeleccionada.path}
        fase={imagenSeleccionada.fase}
        onClose={cerrarImagen}
      />
    </div>
  );
}
