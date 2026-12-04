import PropTypes from "prop-types";
import BandaCofre from "../../../../components/bandaCofre/BandaCofre";
import ColorBadge from "../../../../components/colorBadge/ColorBadge";
import Stepper from "../../../../components/Stepper/Stepper";
import FaseDetalle from "../../../../components/faseDetalle/FaseDetalle";
import "./TarjetaProceso.css";

export default function TarjetaProceso({
  proceso,
  faseAbiertaId,
  onAlternarFase,
  onVerFotos,
}) {
  const fases = proceso.detalleSubprocesos ?? [];

  // Se busca en los datos actuales: no se guarda una copia que se quede vieja
  const faseAbierta =
    faseAbiertaId == null
      ? null
      : fases.find((fase) => String(fase.id) === String(faseAbiertaId));

  return (
    <article className="proceso-card">
      <BandaCofre colorHex={proceso.colorHex}>
        <div>
          <h3 className="cofre-banda__titulo">{proceso.codigoCofre}</h3>
          <p className="cofre-banda__subtitulo">{proceso.referenciaNombre}</p>
        </div>
        <ColorBadge color={proceso.color} colorHex={proceso.colorHex} />
      </BandaCofre>

      <div className="proceso-card__cuerpo">
        <Stepper
          fases={fases}
          selectedId={faseAbierta?.id}
          onSelectFase={(fase) => onAlternarFase(proceso.id, fase.id)}
          bloquearPendientes
        />
        {faseAbierta && (
          <FaseDetalle fase={faseAbierta} onVerFotos={onVerFotos} />
        )}
      </div>
    </article>
  );
}

TarjetaProceso.propTypes = {
  proceso: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    codigoCofre: PropTypes.string,
    referenciaNombre: PropTypes.string,
    color: PropTypes.string,
    colorHex: PropTypes.string,
    detalleSubprocesos: PropTypes.array,
  }).isRequired,
  faseAbiertaId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onAlternarFase: PropTypes.func.isRequired,
  onVerFotos: PropTypes.func,
};
