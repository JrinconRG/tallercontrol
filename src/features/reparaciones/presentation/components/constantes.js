import { TIPOS_EXTRA } from "../../domain/entities/ExtraCofre";

export const FILTRO_TODOS = "todos";

export const FILTROS_TIPO = [
  { value: FILTRO_TODOS, label: "Todos los tipos" },
  { value: TIPOS_EXTRA.PINTURA, label: "Pintura" },
  { value: TIPOS_EXTRA.CAMBIO_TELA, label: "Cambio de tela" },
  { value: TIPOS_EXTRA.EMPAQUE, label: "Empaque" },
  { value: TIPOS_EXTRA.OTRO, label: "Otro" },
];

export const FILTROS_ESTADO = [
  { value: FILTRO_TODOS, label: "Todos" },
  { value: "pendiente", label: "Pendientes" },
  { value: "pagado", label: "Pagados" },
];

export const FILAS_POR_PAGINA = 10;
