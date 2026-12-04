import { useEffect, useMemo } from "react";
import Table from "../../../../../components/Table/Table";
import MetricaCard from "../../../../../components/metricaCard/MetricaCard";
import { Icon } from "../../../../../components/ui/Icon";
import { calcularTiempoTranscurrido } from "../../../../../utils/calcularTranscurrido";
import { colorTextoSobre } from "../../../../../utils/colorContraste";
import { pesos } from "../../../../../utils/formatearPesos";
import { COLUMNAS_EXTRAS, crearColumnasFases } from "./columnasDetalleCofre";
import BandaCofre from "../../../../../components/bandaCofre/BandaCofre";
import "./DrawerDetalleCofre.css";

const contar = (n, singular, plural) => `${n} ${n === 1 ? singular : plural}`;

export default function DrawerDetalleCofre({ proceso, onCerrar, onVerImagen }) {
  const fases = proceso.detalleSubprocesos ?? [];
  const extras = proceso.extras ?? [];

  useEffect(() => {
    const alPresionar = (e) => {
      if (e.key === "Escape") onCerrar();
    };
    globalThis.addEventListener("keydown", alPresionar);
    return () => globalThis.removeEventListener("keydown", alPresionar);
  }, [onCerrar]);

  const columnasFases = useMemo(
    () => crearColumnasFases({ onVerImagen }),
    [onVerImagen],
  );

  const textoHeader = colorTextoSobre(proceso.colorHex);
  const estiloHeader = textoHeader
    ? { "--cofre-color": proceso.colorHex, "--cofre-texto": textoHeader }
    : undefined;

  return (
    <div className="drawer-overlay">
      <button
        className="drawer-backdrop"
        type="button"
        aria-label="Cerrar detalle"
        onClick={onCerrar}
      />
      <dialog
        className="drawer"
        open
        aria-modal="true"
        aria-labelledby="drawer-cofre-titulo"
      >
        <BandaCofre colorHex={proceso.colorHex} className="drawer-header">
          <div>
            <p className="drawer-cofre__eyebrow">Detalle del cofre</p>
            <h3 id="drawer-cofre-titulo" className="drawer-cofre__titulo">
              {proceso.codigoCofre}
            </h3>
            <div className="drawer-cofre__meta">
              <span className="drawer-cofre__dato">
                <Icon name="User" size={16} />
                {proceso.asignado || "No asignado"}
              </span>
              {proceso.color && (
                <span className="drawer-cofre__color">
                  <span
                    className="drawer-cofre__color-punto"
                    aria-hidden="true"
                  />
                  {proceso.color}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            className="drawer-cofre__cerrar"
            aria-label="Cerrar detalle"
            onClick={onCerrar}
          >
            <Icon name="X" size={18} />
          </button>
        </BandaCofre>

        <div className="drawer-body">
          <div className="drawer-cofre__metricas">
            <MetricaCard
              icono="Package"
              label="Referencia"
              valor={proceso.referenciaNombre}
            />
            <MetricaCard
              icono="Clock"
              label="Tiempo total"
              valor={calcularTiempoTranscurrido(
                proceso.fechaInicio,
                proceso.fechaFin,
              )}
            />
            <MetricaCard
              icono="Coins"
              label="Mano de obra"
              valor={pesos(proceso.totalAcumulado)}
            />
            <MetricaCard
              icono="Wrench"
              label="Extras"
              valor={pesos(proceso.totalExtras)}
              tono="advertencia"
            />
          </div>

          <section className="drawer-cofre__bloque">
            <div className="drawer-cofre__seccion">
              <h4 className="drawer-cofre__titulo-seccion">
                Desglose de fases
              </h4>
              <span className="drawer-cofre__conteo">
                {contar(fases.length, "fase", "fases")}
              </span>
            </div>
            <Table
              tableClassName="drawer-table"
              columns={columnasFases}
              data={fases}
              rowKey="id"
            />
          </section>

          {extras.length > 0 && (
            <section className="drawer-cofre__bloque">
              <div className="drawer-cofre__seccion">
                <h4 className="drawer-cofre__titulo-seccion">Extras</h4>
                <span className="drawer-cofre__conteo">
                  {contar(extras.length, "registro", "registros")}
                </span>
              </div>
              <Table
                tableClassName="drawer-table"
                columns={COLUMNAS_EXTRAS}
                data={extras}
                rowKey="id"
              />
            </section>
          )}
        </div>
      </dialog>
    </div>
  );
}
