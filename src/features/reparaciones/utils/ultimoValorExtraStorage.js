const STORAGE_KEY_PREFIX = "extras:ultimo-valor:";

export const leerUltimoValorExtra = (tipo) => {
  try {
    return globalThis.localStorage.getItem(STORAGE_KEY_PREFIX + tipo) ?? "";
  } catch {
    return "";
  }
};

export const guardarUltimoValorExtra = (tipo, valor) => {
  try {
    globalThis.localStorage.setItem(
      STORAGE_KEY_PREFIX + tipo,
      String(valor),
    );
  } catch {
    // El último valor es una comodidad; no debe impedir registrar extras.
  }
};
