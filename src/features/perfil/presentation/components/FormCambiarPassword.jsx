import { useRef, useState } from "react";
import PropTypes from "prop-types";
import { useToast } from "../../../../hooks/useToast";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { useCambiarPassword } from "../../application/hooks/useCambiarPassword";
import { validarCambioPassword } from "../../application/validarCambioPassword";
import RequisitosPassword from "./RequisitosPassword";

const FORM_VACIO = { actual: "", nueva: "", confirmar: "" };
const ORDEN_CAMPOS = ["actual", "nueva", "confirmar"];

function CampoPassword({
  id,
  label,
  autoComplete,
  value,
  onChange,
  error,
  inputRef,
}) {
  const errorId = `${id}-error`;

  return (
    <div className="perfil-campo">
      <label htmlFor={id}>{label}</label>
      <input
        ref={inputRef}
        id={id}
        className="perfil-input"
        type="password"
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="perfil-campo__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

CampoPassword.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  autoComplete: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  inputRef: PropTypes.shape({ current: PropTypes.any }),
};

export default function FormCambiarPassword({ usuario }) {
  const { showSuccess, showError } = useToast();
  const { cambiarPassword, cambiando } = useCambiarPassword();
  const [form, setForm] = useState(FORM_VACIO);
  const [errores, setErrores] = useState({});

  const refs = {
    actual: useRef(null),
    nueva: useRef(null),
    confirmar: useRef(null),
  };

  // Al escribir se limpia solo el error de ese campo
  const alCambiar = (campo) => (e) => {
    setForm((prev) => ({ ...prev, [campo]: e.target.value }));
    setErrores((prev) => ({ ...prev, [campo]: undefined }));
  };

  const enviar = async (e) => {
    e.preventDefault();

    const { esValido, errores: nuevosErrores } = validarCambioPassword(form);
    if (!esValido) {
      setErrores(nuevosErrores);
      // El foco va al primer campo con problema
      const primero = ORDEN_CAMPOS.find((campo) => nuevosErrores[campo]);
      refs[primero]?.current?.focus();
      return;
    }

    try {
      await cambiarPassword({ actual: form.actual, nueva: form.nueva });
      setForm(FORM_VACIO);
      setErrores({});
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

      <CampoPassword
        id="perfil-clave-actual"
        label="Contraseña actual"
        autoComplete="current-password"
        value={form.actual}
        onChange={alCambiar("actual")}
        error={errores.actual}
        inputRef={refs.actual}
      />

      <div className="perfil-form__grid">
        <CampoPassword
          id="perfil-clave-nueva"
          label="Nueva contraseña"
          autoComplete="new-password"
          value={form.nueva}
          onChange={alCambiar("nueva")}
          error={errores.nueva}
          inputRef={refs.nueva}
        />
        <CampoPassword
          id="perfil-clave-confirmar"
          label="Confirmar contraseña"
          autoComplete="new-password"
          value={form.confirmar}
          onChange={alCambiar("confirmar")}
          error={errores.confirmar}
          inputRef={refs.confirmar}
        />
      </div>

      <RequisitosPassword
        password={form.nueva}
        resaltarPendientes={Boolean(errores.nueva)}
      />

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
  correo: PropTypes.string,
};
