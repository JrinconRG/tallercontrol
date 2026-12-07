import { useState } from "react";
import PropTypes from "prop-types";
import { Icon } from "../ui/Icon.jsx";
import DeleteConfirmPopover from "./DeleteConfirmPopover.jsx";

const ANCHO_POPOVER = 220;

export default function BotonEliminarFila({
  row,
  itemAEliminar,
  setItemAEliminar,
  isDeleting,
  onConfirm,
}) {
  const [coords, setCoords] = useState(null);
  const abierto = itemAEliminar?.id === row.id;

  function abrir(e) {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ top: rect.bottom + 6, left: rect.right - ANCHO_POPOVER });
    setItemAEliminar(row);
  }

  function cancelar() {
    setItemAEliminar(null);
    setCoords(null);
  }

  return (
    <>
      <button
        type="button"
        className="btn btn-eliminar-fila"
        onClick={abrir}
        aria-label={`Eliminar ${row.nombre}`}
        title="Eliminar"
      >
        <Icon name="Trash2" size={16} />
      </button>

      <DeleteConfirmPopover
        open={abierto}
        coords={coords}
        nombreItem={row.nombre}
        loading={isDeleting}
        onConfirm={onConfirm}
        onCancel={cancelar}
      />
    </>
  );
}

BotonEliminarFila.propTypes = {
  row: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    nombre: PropTypes.string,
  }).isRequired,
  itemAEliminar: PropTypes.object,
  setItemAEliminar: PropTypes.func.isRequired,
  isDeleting: PropTypes.bool,
  onConfirm: PropTypes.func.isRequired,
};
