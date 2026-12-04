const ZONA_COLOMBIA = "America/Bogota";
const SOLO_FECHA = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Normaliza un string ISO/PostgreSQL para poder crear un Date.
 *
 * @param {string | Date} fecha
 * @returns {Date}
 */
export function normalizarFechaUTC(fecha) {
  if (!fecha) return new Date();
  if (fecha instanceof Date) return fecha;

  let str = String(fecha).trim();

  // Reemplazar espacio entre fecha y hora por 'T' si existe
  if (str.includes(" ") && !str.includes("T")) {
    str = str.replace(" ", "T");
  }

  // Si no especifica zona horaria, asumimos UTC agregando 'Z'
  if (!str.includes("Z") && !str.includes("+") && !str.includes("-", 10)) {
    str += "Z";
  }

  // "+00" no se puede leer: se completa a "+00:00"
  str = str.replace(/(T.*[+-]\d{2})$/, "$1:00");

  return new Date(str);
}

/**
 * Devuelve el día calendario como Date a medianoche local.
 * - "YYYY-MM-DD" se respeta tal cual.
 * - Un timestamp se convierte primero al día de Colombia.
 *
 * @param {string | Date} fecha
 * @returns {Date | null}
 */
export function parseFechaLocal(fecha) {
  if (!fecha) return null;
  if (fecha instanceof Date) return fecha;

  let dia = String(fecha).trim();

  if (!SOLO_FECHA.test(dia)) {
    const instante = normalizarFechaUTC(dia);
    if (Number.isNaN(instante.getTime())) return null;
    dia = instante.toLocaleDateString("en-CA", { timeZone: ZONA_COLOMBIA });
  }

  const [year, month, day] = dia.split("-").map(Number);
  if (!year || !month || !day) return null;

  return new Date(year, month - 1, day);
}

export const aFechaYMD = (valor) => {
  if (!valor) return null;
  if (typeof valor === "string" && SOLO_FECHA.test(valor)) return valor;
  const d = valor instanceof Date ? valor : new Date(valor);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
