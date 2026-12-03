import { TIPOS_EXTRA } from "../domain/entities/ExtraCofre";

export const validarFormularioExtra = ({
  seleccion,
  tipo,
  descripcion,
  trabajadorId,
  valor,
}) => {
  if (seleccion.size === 0) return "Selecciona al menos un cofre";
  if (tipo === TIPOS_EXTRA.OTRO && !descripcion.trim()) {
    return "Escribe el nombre del trabajo";
  }
  if (!trabajadorId) return "Elige a quién se le paga";
  if (!(Number(valor) > 0)) return "Escribe un valor mayor a cero";
  return "";
};
