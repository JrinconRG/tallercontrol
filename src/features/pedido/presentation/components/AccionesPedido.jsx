import PropTypes from "prop-types";
import { Icon } from "../../../../components/ui/Icon";
import { useToast } from "../../../../hooks/useToast";
import { useCopiarAlPortapapeles } from "../../../../hooks/useCopiarAlPortapapeles";
import { armarResumenPedido } from "../../application/armarResumenPedido.js";

export default function AccionesPedido({ pedido, grupos }) {
  const { showError } = useToast();
  const { copiar, copiado } = useCopiarAlPortapapeles();

  const copiarResumen = async () => {
    try {
      await copiar(armarResumenPedido(pedido, grupos));
    } catch {
      showError("No se pudo copiar el resumen");
    }
  };

  return (
    <div className="pedido-acciones">
      <button
        type="button"
        className="btn btn-primary"
        onClick={copiarResumen}
        disabled={grupos.length === 0}
      >
        <Icon name={copiado ? "Check" : "Copy"} size={18} />
        {copiado ? "Copiado" : "Copiar resumen"}
      </button>
    </div>
  );
}

AccionesPedido.propTypes = {
  pedido: PropTypes.object.isRequired,
  grupos: PropTypes.array.isRequired,
};
