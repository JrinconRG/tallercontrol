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
      await cerrarTodas();
    } catch (err) {
      showError(getAppErrorMessage(err));
      setConfirmando(false);
    }
  };

  return (
    <div className="perfil-sesiones">
      <p className="perfil-sesiones__texto">
        Cierra tu sesión en todos los equipos donde hayas entrado, incluido
        este. Úsalo si perdiste un celular o dejaste la sesión abierta en un
        equipo ajeno.
      </p>

      {confirmando ? (
        <fieldset
          className="perfil-sesiones__confirmar"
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
        </fieldset>
      ) : (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setConfirmando(true)}
        >
          Cerrar todas las sesiones
        </button>
      )}
    </div>
  );
}
