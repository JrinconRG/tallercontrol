import { useState } from "react";
import PropTypes from "prop-types";
import { useToast } from "../../../../hooks/useToast";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { useCambiarPassword } from "../../application/hooks/useCambiarPassword";
import { validarCambioPassword } from "../../application/validarCambioPassword";
import RequisitosPassword from "./RequisitosPassword";

const FORM_VACIO = { actual: "", nueva: "", confirmacion: "" };

export default function FormCambiarPassword({ usuario }) {
  const { showSuccess, showError } = useToast();
  const { cambiarPassword, cambiando } = useCambiarPassword();
  const [form, setForm] = useState(FORM_VACIO);
  const [errorForm, setErrorForm] = useState("");

  const alCambiar = (campo) => (e) => {
    setForm((prev) => ({ ...prev, [campo]: e.target.value }));
    setErrorForm("");
  };

  const enviar = async (e) => {
    e.preventDefault();

    const { esValido, errores } = validarCambioPassword({
      ...form,
      confirmar: form.confirmacion,
    });
    if (!esValido) {
      const primerError = Object.values(errores).flat()[0];
      setErrorForm(primerError);
      return;
    }

    try {
      await cambiarPassword({
        usuario,
        actual: form.actual,
        nueva: form.nueva,
      });
      setForm(FORM_VACIO);
      showSuccess("Contraseña actualizada");
    } catch (err) {
      showError(getAppErrorMessage(err));
    }
  };

  return (
    <form className="perfil-form" onSubmit={enviar} noValidate>
      {/* Ayuda a los gestores de contraseñas a saber de qué cuenta es */}
      <input
        type="text"
        value={usuario ?? ""}
        autoComplete="username"
        readOnly
        hidden
      />

      <div className="perfil-campo">
        <label htmlFor="perfil-clave-actual">Contraseña actual</label>
        <input
          id="perfil-clave-actual"
          className="perfil-input"
          type="password"
          autoComplete="current-password"
          value={form.actual}
          onChange={alCambiar("actual")}
        />
      </div>

      <div className="perfil-form__grid">
        <div className="perfil-campo">
          <label htmlFor="perfil-clave-nueva">Nueva contraseña</label>
          <input
            id="perfil-clave-nueva"
            className="perfil-input"
            type="password"
            autoComplete="new-password"
            value={form.nueva}
            onChange={alCambiar("nueva")}
          />
        <RequisitosPassword password={form.nueva} />
        </div>

        <div className="perfil-campo">
          <label htmlFor="perfil-clave-confirmacion">
            Confirmar contraseña
          </label>
          <input
            id="perfil-clave-confirmacion"
            className="perfil-input"
            type="password"
            autoComplete="new-password"
            value={form.confirmacion}
            onChange={alCambiar("confirmacion")}
          />
        </div>
      </div>

      <p className="perfil-error" role="alert">
        {errorForm}
      </p>

      <div className="perfil-acciones">
        <button type="submit" className="btn btn-primary" disabled={cambiando}>
          {cambiando ? "Actualizando…" : "Actualizar contraseña"}
        </button>
      </div>
    </form>
  );
}

FormCambiarPassword.propTypes = {
  usuario: PropTypes.string,
};
