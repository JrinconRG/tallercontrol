import { aTimestamp } from "../../../../utils/formatearFechas";

export class Proceso {
  constructor({
    id,
    codigoCofre,
    estado,
    totalAcumulado,
    fechaInicio,
    ultimaFaseOrden,
    siguienteFaseOrden,
    siguienteCargoId,
    siguienteCargoNombre,
    totalFases,
    fasesCompletadas,
    fechaFin,
    pagado,
    referenciaId,
    referenciaCodigoNombre,
    referenciaNombre,
    detalleSubprocesos = [],
    color,
    colorHex,
    asignado,
    extras,
    totalExtras,
  }) {
    this.id = id;
    this.totalAcumulado = totalAcumulado;
    this.referenciaId = referenciaId;
    this.codigoCofre = codigoCofre;
    this.estado = estado;
    this.fechaInicio = fechaInicio;
    this.ultimaFaseOrden = ultimaFaseOrden;
    this.siguienteFaseOrden = siguienteFaseOrden;
    this.siguienteCargoId = siguienteCargoId;
    this.siguienteCargoNombre = siguienteCargoNombre;
    this.totalFases = totalFases;
    this.fasesCompletadas = fasesCompletadas;
    this.fechaFin = fechaFin;
    this.pagado = pagado;
    this.referenciaCodigoNombre = referenciaCodigoNombre;
    this.referenciaNombre = referenciaNombre;
    this.detalleSubprocesos = detalleSubprocesos;
    this.color = color;
    this.colorHex = colorHex;
    this.asignado = asignado;
    this.extras = extras ?? [];
    this.totalExtras = totalExtras ?? 0;
  }
  estaActivo() {
    return this.estado === "activo" || this.estado === "en_proceso";
  }
  estaFinalizado() {
    return this.estado === "finalizado";
  }
  obtenerUltimaActividad() {
    return Math.max(
      aTimestamp(this.fechaInicio),
      aTimestamp(this.fechaFin),
      ...this.detalleSubprocesos.map((sub) => sub.obtenerUltimaActividad()),
    );
  }
  obtenerTotalCofre() {
    return Number(this.totalAcumulado ?? 0) + Number(this.totalExtras ?? 0);
  }

  obtenerEstadoPago() {
    const items = [...this.detalleSubprocesos, ...this.extras];
    if (items.length === 0) return this.pagado ? "pagado" : "pendiente";

    const pagados = items.filter((item) => item.pagado).length;
    if (pagados === items.length) return "pagado";
    return pagados > 0 ? "parcial" : "pendiente";
  }

  obtenerEstadoDetallado() {
    const todasFinalizadas =
      this.detalleSubprocesos.length > 0 &&
      this.detalleSubprocesos.every((sub) => sub.estaFinalizado());

    if (todasFinalizadas) {
      return "Completado";
    }

    const faseEnCurso = this.detalleSubprocesos.find(
      (sub) => sub.estado === "en_proceso",
    );
    if (faseEnCurso) {
      return `En ${faseEnCurso.cargoNombre}`;
    }

    const primeraPendiente = this.detalleSubprocesos.find(
      (sub) => sub.estado === "pendiente",
    );

    if (primeraPendiente) {
      if (primeraPendiente.ordenProceso === 1) {
        return "Sin Iniciar";
      }
      return `Espera: ${primeraPendiente.cargoNombre}`;
    }

    return "Desconocido";
  }
}
