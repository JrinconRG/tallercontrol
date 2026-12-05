import { obtenerRequisitosPassword } from "../../application/validarCambioPassword";
import "./RequisitosPassword.css";

export const RequisitosPassword = ({ password = "" }) => (
  <ul className="requisitos-password" aria-label="Requisitos de la contraseña">
    {obtenerRequisitosPassword(password).map(({ id, texto, cumple }) => (
      <li
        key={id}
        className={`requisitos-password__item${cumple ? " requisitos-password__item--cumplido" : ""}`}
        aria-label={`${texto}: ${cumple ? "cumplido" : "pendiente"}`}
      >
        <span className="requisitos-password__icono" aria-hidden="true">
          {cumple ? "✓" : "✗"}
        </span>
        <span>{texto}</span>
      </li>
    ))}
  </ul>
);

export default RequisitosPassword;
