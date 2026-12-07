import { useMemo } from "react";
import { useGetReporteTrabajadorNomina } from "../../application/hooks/useObtenerReporteTrabajadorNomina";
import Table from "../../../../components/Table/Table";
import ColorBadge from "../../../../components/colorBadge/ColorBadge";
import { formatearMinutosA_DHMS } from "../../../../utils/timeFormatter";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { renderDosLineas } from "../../../../utils/renderDosLineas";
import {
  formatPeriodo,
  formatFechaCorta,
} from "../../../../utils/formatearFechas";
import { pesos } from "../../../../utils/formatearPesos";

const esReparacion = (row) =>
  String(row.tipoRegistro ?? "")
    .toLowerCase()
    .includes("extra");

const columnasTareas = [
  {
    key: "cofre",
    label: "Cofre",
    render: (row) => (
      <div className="drawer-cofre__celda">
        <span className="drawer-cofre__celda-principal">
          {row.codigoCofre || "—"}
        </span>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "6px",
          }}
        >
          <span className="drawer-cofre__celda-secundaria">
            {row.referenciaNombre || "Sin referencia"}
          </span>
          <ColorBadge color={row.colorNombre} colorHex={row.colorHex} />
        </span>
      </div>
    ),
  },
  {
    key: "produccion",
    label: "Producción",
    render: (row) =>
      esReparacion(row)
        ? renderDosLineas(formatFechaCorta(row.fechaFin), "", "")
        : renderDosLineas(
            formatearMinutosA_DHMS(row.duracionMinutos),
            formatPeriodo(row.fechaInicio, row.fechaFin),
            "Sin fechas",
          ),
  },
  {
    key: "faseNombre",
    label: "Fase",
    render: (row) =>
      esReparacion(row)
        ? renderDosLineas("Reparación", row.faseNombre, "")
        : row.faseNombre,
  },
  {
    key: "valorCalculado",
    label: "Valor",
    render: (row) => pesos(row.valorCalculado),
  },
];

const tituloGrupoStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  fontSize: "var(--font-small)",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
};

function ResumenItem({ label, valor, alignRight }) {
  return (
    <div style={{ textAlign: alignRight ? "right" : "left" }}>
      <span
        style={{
          display: "block",
          fontSize: "var(--font-small)",
          color: "#6b7280",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      <strong style={{ fontSize: "var(--font-title)" }}>{valor}</strong>
    </div>
  );
}

function GrupoTareas({ titulo, tareas, pendiente }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <h3
        style={{
          ...tituloGrupoStyle,
          color: pendiente ? "var(--warning-700, #b45309)" : "#374151",
        }}
      >
        {titulo}
        <span>
          {tareas.length} {tareas.length === 1 ? "tarea" : "tareas"}
        </span>
      </h3>
      <Table columns={columnasTareas} data={tareas} rowKey="subprocesoId" />
    </div>
  );
}

const sumar = (lista, campo) =>
  lista.reduce((acc, row) => acc + (Number(row[campo]) || 0), 0);

export default function AuditoriaNominaDrawer({
  isOpen,
  onClose,
  trabajador,
  fechaInicio,
  fechaFin,
  incluirPendientes,
}) {
  const {
    reporteTrabajadorNomina = [],
    loading,
    error,
  } = useGetReporteTrabajadorNomina(
    trabajador?.trabajadorId,
    fechaInicio,
    fechaFin,
    incluirPendientes,
  );

  const { tareasPeriodo, tareasPendientes } = useMemo(
    () => ({
      tareasPeriodo: reporteTrabajadorNomina.filter((r) => !r.esPendiente),
      tareasPendientes: reporteTrabajadorNomina.filter((r) => r.esPendiente),
    }),
    [reporteTrabajadorNomina],
  );

  const valorPeriodo = sumar(tareasPeriodo, "valorCalculado");
  const valorPendientes = sumar(tareasPendientes, "valorCalculado");
  const minutosPeriodo = sumar(tareasPeriodo, "duracionMinutos");
  const hayPendientes = tareasPendientes.length > 0;

  let contenidoAuditoria;

  if (loading) {
    contenidoAuditoria = <p>Cargando auditoría...</p>;
  } else if (error) {
    contenidoAuditoria = <p>Error: {getAppErrorMessage(error)}</p>;
  } else if (reporteTrabajadorNomina.length === 0) {
    contenidoAuditoria = <p>No se encontraron registros para este periodo.</p>;
  } else {
    contenidoAuditoria = (
      <>
        {tareasPeriodo.length === 0 ? (
          <p style={{ color: "#6b7280", fontSize: "var(--font-small)" }}>
            No hay tareas realizadas en este periodo.
          </p>
        ) : (
          <GrupoTareas
            titulo="Realizado en el periodo"
            tareas={tareasPeriodo}
          />
        )}

        {hayPendientes && (
          <GrupoTareas
            titulo="Pendientes de periodos anteriores"
            tareas={tareasPendientes}
            pendiente
          />
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            background: "#f8f9fa",
            padding: "16px 20px",
            borderRadius: "8px",
            border: "1px solid var(--neutral-300)",
            marginTop: "auto",
          }}
        >
          {hayPendientes ? (
            <>
              <ResumenItem
                label={`Periodo · ${tareasPeriodo.length}`}
                valor={pesos(valorPeriodo)}
              />
              <ResumenItem
                label={`Pendientes · ${tareasPendientes.length}`}
                valor={pesos(valorPendientes)}
              />
              <ResumenItem
                label="Total general"
                valor={pesos(valorPeriodo + valorPendientes)}
                alignRight
              />
            </>
          ) : (
            <>
              <ResumenItem label="Tareas" valor={tareasPeriodo.length} />
              <ResumenItem
                label="Tiempo"
                valor={formatearMinutosA_DHMS(minutosPeriodo)}
              />
              <ResumenItem
                label="Total"
                valor={pesos(valorPeriodo)}
                alignRight
              />
            </>
          )}
        </div>
      </>
    );
  }

  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <dialog
        className="drawer drawer--sm"
        open
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: "650px", width: "100%" }}
      >
        <div className="drawer-header">
          <div className="drawer-tittle">
            <h2>Auditoría: {trabajador?.nombre}</h2>
            <span>Cédula: {trabajador?.documento}</span>
          </div>
          <button className="btn btn-terciary" onClick={onClose}>
            ✕
          </button>
        </div>

        <div
          className="drawer-body"
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          {contenidoAuditoria}
        </div>
      </dialog>
    </div>
  );
}
