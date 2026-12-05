export const obtenerRequisitosPassword = (password = "") => [
  {
    id: "longitud",
    texto: "Mínimo 8 caracteres",
    cumple: password.length >= 8,
  },
  {
    id: "mayuscula",
    texto: "Una letra mayúscula",
    cumple: /[A-Z]/.test(password),
  },
  {
    id: "minuscula",
    texto: "Una letra minúscula",
    cumple: /[a-z]/.test(password),
  },
  { id: "numero", texto: "Un número", cumple: /[0-9]/.test(password) },
  {
    id: "especial",
    texto: "Un carácter especial",
    cumple: /[^A-Za-z0-9]/.test(password),
  },
];

export const cumpleRequisitosPassword = (password = "") =>
  obtenerRequisitosPassword(password).every(({ cumple }) => cumple);

export const validarCambioPassword = ({
  actual = "",
  nueva = "",
  confirmar = "",
} = {}) => {
  const errores = {};

  if (!actual) errores.actual = "Escribe tu contraseña actual.";

  if (!nueva) {
    errores.nueva = "Escribe una contraseña nueva.";
  } else if (!cumpleRequisitosPassword(nueva)) {
    // El detalle de qué falta ya lo muestra la lista de requisitos
    errores.nueva = "La contraseña nueva no cumple todos los requisitos.";
  } else if (nueva === actual) {
    errores.nueva = "La contraseña nueva debe ser distinta a la actual.";
  }

  if (!confirmar) {
    errores.confirmar = "Confirma tu contraseña nueva.";
  } else if (nueva !== confirmar) {
    errores.confirmar = "Las contraseñas nuevas no coinciden.";
  }

  return { esValido: Object.keys(errores).length === 0, errores };
};
