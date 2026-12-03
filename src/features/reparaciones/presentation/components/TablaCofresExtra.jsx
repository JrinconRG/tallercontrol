import { useMemo, useState } from "react";
import Table from "../../../../components/Table/Table";
import Pagination from "../../../../components/pagination/Pagination";
import SearchBar from "../../../../components/ui/seachBar";
import { usePagination } from "../../../../hooks/usePagination";
import { formatFechaCorta } from "../../../../utils/formatearFechas";

export default function TablaCofresExtra({
  historial,
  cargando,
  error,
  onReintentar,
  seleccion,
  onToggle,
  onTogglePagina,
}) {
  const [busqueda, setBusqueda] = useState("");

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    const terminados = historial.filter((proceso) => proceso.estaFinalizado());
    if (!q) return terminados;
    return terminados.filter((proceso) =>
      [proceso.codigoCofre, proceso.referenciaNombre, proceso.color]
        .filter(Boolean)
        .some((texto) => String(texto).toLowerCase().includes(q)),
    );
  }, [historial, busqueda]);

  const {
    page,
    limit,
    totalItems,
    paginatedData,
    setPage,
    setLimit,
    resetPage,
  } = usePagination(filtrados, 10);

  const paginaCompleta =
    paginatedData.length > 0 &&
    paginatedData.every((proceso) => seleccion.has(proceso.id));

  const columnas = [
    {
      key: "seleccion",
      width: 48,
      label: (
        <input
          type="checkbox"
          aria-label="Seleccionar todos los cofres de la página"
          checked={paginaCompleta}
          onChange={() => onTogglePagina(paginatedData, paginaCompleta)}
        />
      ),
      render: (proceso) => (
        <input
          type="checkbox"
          aria-label={`Seleccionar ${proceso.codigoCofre}`}
          checked={seleccion.has(proceso.id)}
          onChange={() => onToggle(proceso.id)}
          onClick={(event) => event.stopPropagation()}
        />
      ),
    },
    { key: "codigoCofre", label: "Código" },
    { key: "referenciaNombre", label: "Referencia" },
    {
      key: "color",
      label: "Color",
      render: (proceso) =>
        proceso.color ? (
          <span
            style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: proceso.colorHex,
              }}
            />
            {proceso.color}
          </span>
        ) : (
          "—"
        ),
    },
    {
      key: "fechaFin",
      label: "Finalización",
      render: (row) => formatFechaCorta(row.fechaFin),
    },
    { key: "asignado", label: "Asignado a" },
  ];

  const hayBusqueda = busqueda.trim() !== "";
  const renderContenido = () => {
    if (cargando) {
      return <p className="extra-card__vacio">Cargando cofres…</p>;
    }

    if (error) {
      return (
        <div className="extra-card__vacio" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => onReintentar()}>
            Reintentar
          </button>
        </div>
      );
    }

    if (totalItems === 0) {
      return hayBusqueda ? (
        <div className="extra-card__vacio">
          <p>No hay cofres que coincidan con “{busqueda.trim()}”.</p>
          <button
            type="button"
            onClick={() => {
              setBusqueda("");
              resetPage();
            }}
          >
            Limpiar búsqueda
          </button>
        </div>
      ) : (
        <p className="extra-card__vacio">
          Aún no hay cofres terminados para asignar extras.
        </p>
      );
    }
    return (
      <div className="extra-card__tabla">
        <Table
          columns={columnas}
          data={paginatedData}
          rowKey="id"
          onRowClick={(proceso) => onToggle(proceso.id)}
          rowClassName={(proceso) =>
            seleccion.has(proceso.id) ? "row-selected" : ""
          }
        />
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
    <>
      <div className="extra-card__bloque">
        <span className="extra-card__label">Cofres terminados</span>
        <SearchBar
          value={busqueda}
          onChange={(value) => {
            setBusqueda(value);
            resetPage();
          }}
          placeholder="Buscar por código, referencia o color"
        />
      </div>
      {renderContenido()}
    </>
  );
}
