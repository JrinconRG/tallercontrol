import { useState } from "react";
import { Icon } from "../../../../components/ui/Icon.jsx";
import { useToast } from "../../../../hooks/useToast";
import { usePagination } from "../../../../hooks/usePagination";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { useGetColores } from "../../../colores/application/hooks/useGetColores";
import { useCrearColor } from "../../../colores/application/hooks/useCrearColor";
import { useEliminarColor } from "../../../colores/application/hooks/useEliminarColor";
import PanelBase from "./PanelBase";
import BotonEliminarFila from "../../../../components/DeleteConfirmPopover/BotonEliminarFila.jsx";
import Pagination from "../../../../components/pagination/Pagination.jsx";

const COLOR_INICIAL = "#1E83FF";

export default function PanelColores() {
  const { showSuccess, showError } = useToast();

  const { colores, loading: isLoading, error } = useGetColores();
  const isError = !!error;

  const { crearColor, loading: creando } = useCrearColor();
  const { eliminarColor, loading: eliminando } = useEliminarColor();

  const { page, limit, totalItems, paginatedData, setPage, setLimit } =
    usePagination(colores, 5);

  const [nombre, setNombre] = useState("");
  const [hex, setHex] = useState(COLOR_INICIAL);
  const [aEliminar, setAEliminar] = useState(null);

  async function handleCrear(e) {
    e.preventDefault();

    const limpio = nombre.trim();
    if (!limpio) return;

    try {
      await crearColor({ nombre: limpio, hex });

      showSuccess(
        "Color creado",
        `"${limpio}" ya se puede elegir en los cofres`,
      );

      setNombre("");
    } catch (err) {
      showError("No se pudo crear el color", getAppErrorMessage(err));
    }
  }

  async function handleEliminar() {
    if (!aEliminar) return;

    try {
      await eliminarColor({ id: aEliminar.id });

      showSuccess(
        "Color eliminado",
        `"${aEliminar.nombre}" ya no se podrá elegir`,
      );

      setAEliminar(null);
    } catch (err) {
      showError("No se pudo eliminar el color", getAppErrorMessage(err));
    }
  }

  return (
    <PanelBase
      titulo="Colores de cofres"
      descripcion=" Eliminar un color no cambia los cofres que ya lo usan."
    >
      <form className="panel-config__form" onSubmit={handleCrear}>
        <div className="panel-config__color-picker">
          <label className="panel-config__color-preview">
            <input
              type="color"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              aria-label="Elegir color"
            />

            <span
              className="panel-config__color-circle"
              style={{ backgroundColor: hex }}
            />

            <span className="panel-config__color-edit">
              <Icon name="Pencil" size={13} />
            </span>
          </label>

          <div className="panel-config__color-info">
            <span className="panel-config__color-hex">{hex.toUpperCase()}</span>
            <span className="panel-config__color-hint">
              Haz clic para elegir
            </span>
          </div>
        </div>

        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre del color"
          maxLength={40}
          aria-label="Nombre del color"
        />

        <button
          type="submit"
          className="btn btn-primary"
          disabled={!nombre.trim() || creando}
        >
          <Icon name="Plus" size={18} />
          Agregar
        </button>
      </form>

      {isLoading && <p className="panel-config__estado">Cargando colores…</p>}

      {isError && (
        <p className="panel-config__estado panel-config__estado--error">
          {getAppErrorMessage(error)}
        </p>
      )}

      {!isLoading && !isError && totalItems === 0 && (
        <p className="panel-config__estado">
          Aún no hay colores. Agrega el primero.
        </p>
      )}

      <ul className="lista-config">
        {paginatedData.map((color) => (
          <li key={color.id} className="fila-config">
            <div className="fila-config__detalle-container">
              <span
                className="fila-config__muestra"
                style={{ backgroundColor: color.hex }}
                aria-hidden="true"
              />

              <div className="fila-config__texto">
                <span className="fila-config__nombre">{color.nombre}</span>

                <span className="fila-config__detalle">
                  {color.hex?.toUpperCase()}
                </span>
              </div>
            </div>

            <BotonEliminarFila
              row={color}
              itemAEliminar={aEliminar}
              setItemAEliminar={setAEliminar}
              isDeleting={eliminando}
              onConfirm={handleEliminar}
            />
          </li>
        ))}
      </ul>

      {totalItems > 0 && (
        <Pagination
          totalItems={totalItems}
          limit={limit}
          page={page}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      )}
    </PanelBase>
  );
}
