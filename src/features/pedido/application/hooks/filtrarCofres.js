const normalizar = (texto) =>
  String(texto ?? "")
    .normalize("NFD")
    .replaceAll(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const filtrarCofres = (cofres, busqueda) => {
  const termino = normalizar(busqueda.trim());
  if (!termino) return cofres;

  return cofres.filter((cofre) =>
    [cofre.codigoCofre, cofre.referenciaNombre, cofre.colorNombre].some(
      (valor) => normalizar(valor).includes(termino),
    ),
  );
};
