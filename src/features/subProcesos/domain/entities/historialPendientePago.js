export class HistorialPendientePago {
  constructor({
    id,
    idProceso,
    tipoRegistro,
    trabajadorId,
    trabajadorNombre,
    trabajadorDocumento,
    codigoCofre,
    referenciaCodigo,
    referenciaNombre,
    color,
    colorHex,
    cargoNombre,
    fechaInicio,
    fechaFin,
    duracion,
    duracionMinutos,
    estado,
    pagado,
    valor,
    fotosEvidencia = [],
  }) {
    this.id = id;
    this.idProceso = idProceso;
    this.tipoRegistro = tipoRegistro;

    this.trabajadorId = trabajadorId;
    this.trabajadorNombre = trabajadorNombre;
    this.trabajadorDocumento = trabajadorDocumento;

    this.codigoCofre = codigoCofre;
    this.referenciaCodigo = referenciaCodigo;
    this.referenciaNombre = referenciaNombre;

    this.color = color;
    this.colorHex = colorHex;

    this.cargoNombre = cargoNombre;

    this.fechaInicio = fechaInicio;
    this.fechaFin = fechaFin;
    this.duracion = duracion;
    this.duracionMinutos = duracionMinutos;

    this.estado = estado;
    this.pagado = pagado;
    this.valor = Number(valor ?? 0);

    this.fotosEvidencia = fotosEvidencia;
  }

  esSubproceso() {
    return this.tipoRegistro === "fase";
  }

  esExtra() {
    return this.tipoRegistro === "extra";
  }

  esPagado() {
    return this.pagado === true;
  }

  esFinalizado() {
    return this.estado === "finalizado";
  }
}
