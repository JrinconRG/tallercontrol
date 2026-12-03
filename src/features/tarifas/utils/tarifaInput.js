function obtenerIndiceSeparadorDecimal(valor) {
  const indiceComa = valor.lastIndexOf(",");
  if (indiceComa >= 0) return indiceComa;

  const indicePunto = valor.lastIndexOf(".");
  if (indicePunto >= 0 && valor.length - indicePunto - 1 <= 2) {
    return indicePunto;
  }

  return -1;
}

export function formatearTarifa(valor) {
  if (valor === null || valor === "") return "";

  const [entero, decimal] = String(valor).split(".");
  const enteroFormateado = entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return decimal === undefined
    ? enteroFormateado
    : `${enteroFormateado},${decimal}`;
}

export function normalizarEntradaTarifa(valor) {
  const entrada = String(valor).replace(/[^\d.,]/g, "");
  const indiceDecimal = obtenerIndiceSeparadorDecimal(entrada);

  if (indiceDecimal < 0) return entrada.replace(/\D/g, "");

  const entero = entrada.slice(0, indiceDecimal).replace(/\D/g, "");
  const decimal = entrada.slice(indiceDecimal + 1).replace(/\D/g, "");
  return `${entero}.${decimal}`;
}

export function calcularPosicionCursorTarifa(
  entrada,
  posicionCursor,
  valorFormateado,
) {
  const indiceDecimal = obtenerIndiceSeparadorDecimal(entrada);
  const antesDelCursor = entrada.slice(0, posicionCursor);
  const caracteresSignificativos = [...antesDelCursor].filter(
    (caracter, indice) =>
      /\d/.test(caracter) || indice === indiceDecimal,
  ).length;

  let posicionFormateada = 0;
  let caracteresContados = 0;

  while (
    posicionFormateada < valorFormateado.length &&
    caracteresContados < caracteresSignificativos
  ) {
    if (valorFormateado[posicionFormateada] !== ".") {
      caracteresContados += 1;
    }
    posicionFormateada += 1;
  }

  const caracterAnterior = entrada[posicionCursor - 1];
  const estabaDespuesDeSeparadorMiles =
    caracterAnterior === "." && posicionCursor - 1 !== indiceDecimal;

  if (
    estabaDespuesDeSeparadorMiles &&
    valorFormateado[posicionFormateada] === "."
  ) {
    posicionFormateada += 1;
  }

  return posicionFormateada;
}
