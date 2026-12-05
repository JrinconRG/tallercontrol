const aLineal = (c) =>
  c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;

// Devuelve "#FFFFFF" o "#14171F" según cuál contraste mejor con el fondo.
// Devuelve null si el hex no es válido.
export const colorTextoSobre = (hex) => {
  const limpio = String(hex ?? "").replace("#", "");
  const completo =
    limpio.length === 3 ? [...limpio].map((c) => c + c).join("") : limpio;
  if (!/^[0-9a-f]{6}$/i.test(completo)) return null;

  const [r, g, b] = [0, 2, 4].map((i) =>
    aLineal(Number.parseInt(completo.slice(i, i + 2), 16) / 255),
  );
  const luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  return luminancia > 0.179 ? "#14171F" : "#FFFFFF";
};

export const normalizarHex = (hex) => {
  if (!hex) return undefined;
  return hex.startsWith("#") ? hex : `#${hex}`;
};
