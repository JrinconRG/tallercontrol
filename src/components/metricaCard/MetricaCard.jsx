import { Icon } from "../ui/Icon";
import "./MetricaCard.css";

export default function MetricaCard({ icono, label, valor, tono = "neutro" }) {
  return (
    <div className="metrica-card">
      <span
        className={`metrica-card__icono metrica-card__icono--${tono}`}
        aria-hidden="true"
      >
        <Icon name={icono} size={20} />
      </span>
      <div className="metrica-card__texto">
        <span className="metrica-card__label">{label}</span>
        <strong className="metrica-card__valor">{valor}</strong>
      </div>
    </div>
  );
}
