import { normalizarHex } from "../../../../utils/colorContraste";
const SIN_REFERENCIA = "Sin referencia";

const compararCodigos = (a, b) =>
  String(a).localeCompare(String(b), "es", { numeric: true });

// Una fila por referencia y color, con todos sus códigos en orden
export const agruparCofres = (cofres = []) => {
  const grupos = new Map();

  for (const cofre of cofres) {
    const referencia = cofre.referenciaNombre || SIN_REFERENCIA;
    const colorNombre = cofre.colorNombre || null;
    const clave = `${referencia}|${colorNombre ?? ""}`;

    const grupo = grupos.get(clave) ?? {
      id: clave,
      referencia,
      colorNombre,
      colorHex: normalizarHex(cofre.colorHex) ?? null,
      codigos: [],
    };
    grupo.codigos.push(cofre.codigoCofre);
    grupos.set(clave, grupo);
  }

  const ordenados = [...grupos.values()]
    .map((grupo) => ({
      ...grupo,
      codigos: [...grupo.codigos].sort(compararCodigos),
      cantidad: grupo.codigos.length,
    }))
    .sort(
      (a, b) =>
        a.referencia.localeCompare(b.referencia) ||
        (a.colorNombre ?? "").localeCompare(b.colorNombre ?? ""),
    );

  // Para escribir la referencia solo una vez por bloque
  return ordenados.map((grupo, i) => ({
    ...grupo,
    primeroDeReferencia:
      i === 0 || ordenados[i - 1].referencia !== grupo.referencia,
  }));
};
