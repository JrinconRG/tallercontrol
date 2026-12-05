import PropTypes from "prop-types";
import { Icon } from "../../../../components/ui/Icon";
import { obtenerRequisitosPassword } from "../../application/validarCambioPassword";
import "./RequisitosPassword.css";

export default function RequisitosPassword({
  password = "",
  resaltarPendientes = false,
}) {
  const clase = [
    "requisitos-password",
    resaltarPendientes && "requisitos-password--error",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <ul className={clase} aria-label="Requisitos de la contraseña">
      {obtenerRequisitosPassword(password).map(({ id, texto, cumple }) => (
        <li
          key={id}
          className={`requisitos-password__item${cumple ? " requisitos-password__item--cumplido" : ""}`}
        >
          <span className="requisitos-password__icono" aria-hidden="true">
            <Icon name={cumple ? "CheckCircle2" : "Circle"} size={16} />
          </span>
          <span className="requisitos-password__sr">
            {cumple ? "Cumplido: " : "Pendiente: "}
          </span>
          {texto}
        </li>
      ))}
    </ul>
  );
}

RequisitosPassword.propTypes = {
  password: PropTypes.string,
  resaltarPendientes: PropTypes.bool,
};
