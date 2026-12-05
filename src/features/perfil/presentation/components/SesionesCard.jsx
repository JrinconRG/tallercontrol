import { useState } from "react";
import { useToast } from "../../../../hooks/useToast";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { useCerrarTodasLasSesiones } from "../../application/hooks/useCerrarTodasLasSesiones";

export default function SesionesCard() {
  const { showError } = useToast();
  const { cerrarTodas, cerrando } = useCerrarTodasLasSesiones();
  const [confirmando, setConfirmando] = useState(false);

  const confirmar = async () => {
    try {
      // Si sale bien, el store se limpia y la app redirige al login
      await cerrarTodas();
    } catch (err) {
      showError(getAppErrorMessage(err));
      setConfirmando(false);
    }
  };

  return (
    <div className="perfil-fila">
      <p className="perfil-fila__texto">
        Cierra tu sesión en todos los equipos donde hayas entrado, incluido
        este.
      </p>

      {confirmando ? (
        <div
          className="perfil-fila__acciones"
          role="group"
          aria-label="Confirmar cierre de todas las sesiones"
        >
          <button
            type="button"
            className="btn btn-ghost perfil-peligro"
            onClick={confirmar}
            disabled={cerrando}
          >
            {cerrando ? "Cerrando…" : "Sí, cerrar todas"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setConfirmando(false)}
            disabled={cerrando}
          >
            Cancelar
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setConfirmando(true)}
        >
          Cerrar todas
        </button>
      )}
    </div>
  );
}
