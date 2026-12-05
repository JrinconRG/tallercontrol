// features/auth/infrastructure/errors/authErrorMap.js
export const authErrorMap = {
  invalid_credentials: "Correo o contraseña incorrectos",
  user_not_found: "Correo o contraseña incorrectos",
  email_not_confirmed: "Debes confirmar tu correo antes de ingresar",
  user_banned: "Tu cuenta está bloqueada. Contacta al administrador",
  over_request_rate_limit:
    "Demasiados intentos. Espera unos minutos e intenta de nuevo",
};

export const cambioPasswordErrorMap = {
  invalid_credentials: "Contraseña actual incorrecta",
  same_password: "La nueva contraseña debe ser distinta a la actual",
  weak_password:
    "La nueva contraseña es muy débil. Usa al menos 8 caracteres con letras y números",
  reauthentication_needed:
    "Por seguridad, vuelve a iniciar sesión e intenta de nuevo",
  session_not_found: "Tu sesión expiró. Inicia sesión de nuevo",
  over_request_rate_limit:
    "Demasiados intentos. Espera unos minutos e intenta de nuevo",
};
