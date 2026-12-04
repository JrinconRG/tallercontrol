export const TIPOS_EXTRA = Object.freeze({
  PINTURA: "pintura",
  CAMBIO_TELA: "cambio_tela",
  EMPAQUE: "empaque",
  OTRO: "otro",
});
export const OPCIONES_TIPO_EXTRA = [
  { value: TIPOS_EXTRA.PINTURA, label: "Pintura", titulo: "Reparación" },
  {
    value: TIPOS_EXTRA.CAMBIO_TELA,
    label: "Cambio de tela",
    titulo: "Reparación",
  },
  { value: TIPOS_EXTRA.EMPAQUE, label: "Empaque", titulo: "Empaque" },
  { value: TIPOS_EXTRA.OTRO, label: "Otro", titulo: "Otro" },
];

export class ExtraCofre {
  constructor({
    id,
    procesoId,
    codigoCofre,
    tipo,
    descripcion,
    etiqueta,
    trabajadorId,
    trabajadorNombre,
    referenciaNombre,
    color,
    valor,
    fecha,
    observaciones,
    pagado,
    nominaId,
    fechaPago,
    nombreCliente,
    pedidoId,
    colorHex,
  }) {
    this.id = id;
    this.procesoId = procesoId;
    this.codigoCofre = codigoCofre;
    this.tipo = tipo;
    this.descripcion = descripcion;
    this.etiqueta = etiqueta;
    this.trabajadorId = trabajadorId;
    this.trabajadorNombre = trabajadorNombre;
    this.referenciaNombre = referenciaNombre;
    this.color = color;
    this.valor = valor;
    this.fecha = fecha;
    this.observaciones = observaciones;
    this.pagado = pagado;
    this.nominaId = nominaId;
    this.fechaPago = fechaPago;
    this.nombreCliente = nombreCliente;
    this.pedidoId = pedidoId;
    this.colorHex = colorHex;
  }

  estaAsignado() {
    return this.pedidoId != null;
  }

  estaPagado() {
    return this.pagado === true;
  }

  puedeEliminarse() {
    return !this.estaPagado();
  }

  esReparacion() {
    return (
      this.tipo === TIPOS_EXTRA.PINTURA || this.tipo === TIPOS_EXTRA.CAMBIO_TELA
    );
  }
}
