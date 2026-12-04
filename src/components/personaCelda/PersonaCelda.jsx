import { obtenerIniciales } from "../../utils/ObtenerIniciales";
import "./PersonaCelda.css";

export default function PersonaCelda({ nombre, soloPrimerNombre = true }) {
  if (!nombre?.trim()) return <span>—</span>;

  return (
    <span className="persona-celda">
      <span className="persona-celda__avatar" aria-hidden="true">
        {obtenerIniciales(nombre)}
      </span>
      {soloPrimerNombre ? nombre.trim().split(" ")[0] : nombre}
    </span>
  );
}
