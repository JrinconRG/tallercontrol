import { Icon } from "../../../../components/ui/Icon";
import { useState } from "react";
import DeleteConfirmPopover from "../../../../components/DeleteConfirmPopover/DeleteConfirmPopover";

const ANCHO_POPOVER = 220;

export default function AccionesExtra({
  extra,
  confirmando,
  eliminando,
  onPedirConfirmacion,
  onCancelar,
  onEliminar,
}) {
  const [coords, setCoords] = useState(null);

  if (!extra.puedeEliminarse()) {
    return (
      <span
        className="extra-hist__candado"
        title="Ya se pagó en una nómina"
        aria-label="Ya se pagó en una nómina"
      >
        <Icon name="Lock" size={16} />
      </span>
    );
  }
  const abrir = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      top: rect.bottom + 6,
      left: rect.right - ANCHO_POPOVER,
    });
    onPedirConfirmacion(extra.id);
  };

  const cancelar = () => {
    setCoords(null);
    onCancelar();
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-ghost extra-hist__peligro"
        aria-label={`Eliminar registro de ${extra.codigoCofre}`}
        onClick={abrir}
      >
        <Icon name="Trash2" size={16} />
      </button>
      <DeleteConfirmPopover
        open={confirmando}
        coords={coords}
        nombreItem={`${extra.etiqueta} · ${extra.codigoCofre}`}
        loading={eliminando}
        onConfirm={() => onEliminar(extra)}
        onCancel={cancelar}
      />
    </>
  );
}
