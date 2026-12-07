import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Icon } from "../../../../components/ui/Icon.jsx";
import { useToast } from "../../../../hooks/useToast";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { useCargos } from "../../application/hooks/useCargos";
import { useCrearCargo } from "../../application/hooks/useCrearCargos.js";
import { useEliminarCargo } from "../../application/hooks/useEliminarCargos.js";
import { useReordenarCargos } from "../../application/hooks/useReordenarCargos.js";
import PanelBase from "./PanelBase";
import FilaFase from "./FilaFase";

// Solo se puede arrastrar hacia arriba o abajo
const soloVertical = ({ transform }) => ({ ...transform, x: 0 });

export default function PanelFases() {
  const { showSuccess, showError } = useToast();

  const { cargos, loading: isLoading, error } = useCargos();
  const isError = !!error;

  const { crearCargo, loading: creando } = useCrearCargo();
  const { eliminarCargo, loading: eliminando } = useEliminarCargo();
  const { reordenarCargos, loading: reordenando } = useReordenarCargos();

  // Orden provisional mientras se guarda un arrastre; null = usar el del servidor
  const [ordenLocal, setOrdenLocal] = useState(null);
  const fases = ordenLocal ?? cargos;

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [aEliminar, setAEliminar] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  async function handleDragEnd({ active, over }) {
    if (!over || active.id === over.id) return;

    const desde = fases.findIndex((f) => f.id === active.id);
    const hasta = fases.findIndex((f) => f.id === over.id);
    const nuevo = arrayMove(fases, desde, hasta);

    setOrdenLocal(nuevo);
    try {
      await reordenarCargos({ ids: nuevo.map((f) => f.id) });
    } catch (err) {
      showError("No se pudo cambiar el orden", getAppErrorMessage(err));
    } finally {
      setOrdenLocal(null);
    }
  }

  async function handleCrear(e) {
    e.preventDefault();
    const limpio = nombre.trim();
    if (!limpio) return;

    try {
      await crearCargo({
        nombre: limpio,
        descripcion: descripcion.trim() || null,
      });
      showSuccess("Fase creada", `"${limpio}" quedó al final de la lista`);
      setNombre("");
      setDescripcion("");
    } catch (err) {
      showError("No se pudo crear la fase", getAppErrorMessage(err));
    }
  }

  async function handleEliminar() {
    if (!aEliminar) return;

    try {
      await eliminarCargo({ id: aEliminar.id });
      showSuccess(
        "Fase eliminada",
        `"${aEliminar.nombre}" ya no estará en los cofres nuevos`,
      );
      setAEliminar(null);
    } catch (err) {
      showError("No se pudo eliminar la fase", getAppErrorMessage(err));
    }
  }

  return (
    <PanelBase
      titulo="Fases de producción"
      descripcion="El orden en que se hacen las fases de un cofre. Arrastra desde el asa para cambiarlo. Los cofres que ya están en proceso conservan su orden."
    >
      <form className="panel-config__form" onSubmit={handleCrear}>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre de la fase"
          maxLength={60}
          aria-label="Nombre de la fase"
        />
        <input
          type="text"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Descripción (opcional)"
          aria-label="Descripción de la fase"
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

      {isLoading && <p className="panel-config__estado">Cargando fases…</p>}
      {isError && (
        <p className="panel-config__estado panel-config__estado--error">
          {getAppErrorMessage(error)}
        </p>
      )}
      {!isLoading && !isError && fases.length === 0 && (
        <p className="panel-config__estado">
          Aún no hay fases. Agrega la primera.
        </p>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[soloVertical]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={fases.map((f) => f.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul className="lista-config">
            {fases.map((fase, i) => (
              <FilaFase
                key={fase.id}
                fase={fase}
                posicion={i + 1}
                disabled={reordenando}
                itemAEliminar={aEliminar}
                setItemAEliminar={setAEliminar}
                isDeleting={eliminando}
                onConfirmarEliminar={handleEliminar}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </PanelBase>
  );
}
