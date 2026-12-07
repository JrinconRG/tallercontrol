import PropTypes from "prop-types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Icon } from "../../../../components/ui/Icon.jsx";
import BotonEliminarFila from "../../../../components/DeleteConfirmPopover/BotonEliminarFila.jsx";

export default function FilaFase({
  fase,
  posicion,
  disabled,
  itemAEliminar,
  setItemAEliminar,
  isDeleting,
  onConfirmarEliminar,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: fase.id, disabled });

  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`fila-config${isDragging ? " fila-config--arrastrando" : ""}`}
    >
      <button
        type="button"
        ref={setActivatorNodeRef}
        className="fila-config__asa"
        aria-label={`Mover la fase ${fase.nombre}`}
        {...attributes}
        {...listeners}
      >
        <Icon name="GripVertical" size={18} />
      </button>

      <span className="fila-config__numero">{posicion}</span>

      <div className="fila-config__texto">
        <span className="fila-config__nombre">{fase.nombre}</span>
        {fase.descripcion && (
          <span className="fila-config__detalle">{fase.descripcion}</span>
        )}
      </div>

      <BotonEliminarFila
        row={fase}
        itemAEliminar={itemAEliminar}
        setItemAEliminar={setItemAEliminar}
        isDeleting={isDeleting}
        onConfirm={onConfirmarEliminar}
      />
    </li>
  );
}

FilaFase.propTypes = {
  fase: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    nombre: PropTypes.string.isRequired,
    descripcion: PropTypes.string,
  }).isRequired,
  posicion: PropTypes.number.isRequired,
  disabled: PropTypes.bool,
  itemAEliminar: PropTypes.object,
  setItemAEliminar: PropTypes.func.isRequired,
  isDeleting: PropTypes.bool,
  onConfirmarEliminar: PropTypes.func.isRequired,
};
