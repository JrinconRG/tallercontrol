import { useMemo, useState } from "react";
import Card from "../../../../components/card/Card";
import Select from "../../../../components/ui/select";
import { obtenerIniciales } from "../../../../utils/ObtenerIniciales";
import { pesos } from "../../../../utils/formatearPesos";
import { useToast } from "../../../../hooks/useToast";
import { useSeleccionSet } from "../../application/hooks/useSeleccionSet";
import { useObtenerHistorialProcesos } from "../../../procesos/application/hooks/useObtenerHistorialProcesos";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import {
  OPCIONES_TIPO_EXTRA,
  TIPOS_EXTRA,
} from "../../domain/entities/ExtraCofre";
import { useCrearExtras } from "../../application/hooks/useCrearExtras";
import { useTrabajadoresSelect } from "../../../Trabajadores/application/hooks/useTrabajadoresSelect";
import TablaCofresExtra from "./TablaCofresExtra";
import {
  guardarUltimoValorExtra,
  leerUltimoValorExtra,
} from "../../utils/ultimoValorExtraStorage";
import { validarFormularioExtra } from "../../utils/validarFormularioExtra";
import "./Reparaciones.css";

export default function CardExtraReparaciones() {
  const { showSuccess, showError } = useToast();
  const {
    historial,
    loading: cargandoCofres,
    error: errorCofres,
    refetch,
  } = useObtenerHistorialProcesos();
  const { trabajadoresSelect: trabajadores, loading: cargandoTrabajadores } =
    useTrabajadoresSelect();
  const { crearExtras, creando } = useCrearExtras();
  const { seleccion, alternar, alternarVarios, limpiar } = useSeleccionSet();

  const [tipo, setTipo] = useState(TIPOS_EXTRA.PINTURA);
  const [descripcion, setDescripcion] = useState("");
  const [trabajadorId, setTrabajadorId] = useState("");
  const [valor, setValor] = useState(() =>
    leerUltimoValorExtra(TIPOS_EXTRA.PINTURA),
  );
  const [errorForm, setErrorForm] = useState("");

  const opcion = OPCIONES_TIPO_EXTRA.find((o) => o.value === tipo);
  const esOtro = tipo === TIPOS_EXTRA.OTRO;

  const opcionesTrabajador = useMemo(
    () =>
      trabajadores.map((t) => ({
        ...t,
        iniciales: obtenerIniciales(t.label),
      })),
    [trabajadores],
  );

  const total = seleccion.size * (Number(valor) || 0);

  const cambiarTipo = (nuevo) => {
    setTipo(nuevo);
    setValor(leerUltimoValorExtra(nuevo));
    setDescripcion("");
    setErrorForm("");
  };

  const onToggleCofre = (id) => {
    alternar(id);
    setErrorForm("");
  };

  const onTogglePagina = (cofresPagina, paginaCompleta) => {
    alternarVarios(cofresPagina, paginaCompleta);
    setErrorForm("");
  };

  const registrar = async () => {
    const mensaje = validarFormularioExtra({
      seleccion,
      tipo,
      descripcion,
      trabajadorId,
      valor,
    });
    if (mensaje) {
      setErrorForm(mensaje);
      return;
    }
    try {
      const creados = await crearExtras({
        tipo,
        descripcion: esOtro ? descripcion.trim() : "",
        trabajadorId,
        valor,
        procesoIds: [...seleccion],
      });
      guardarUltimoValorExtra(tipo, valor);
      showSuccess(
        `${creados} ${creados === 1 ? "registro creado" : "registros creados"}. Saldrán en la próxima nómina.`,
      );
      limpiar();
      setDescripcion("");
      setErrorForm("");
    } catch (err) {
      showError(getAppErrorMessage(err));
    }
  };

  return (
    <div className="page-reparaciones-body">
      <Card
        title={opcion.titulo}
        description={esOtro ? "Escribe el nombre del trabajo" : opcion.label}
        className="extra-card"
      >
        <div className="extra-card__form">
          <div className="extra-card__bloque">
            <span className="extra-card__label">Tipo</span>
            <fieldset
              className="extra-card__tipos"
              aria-label="Tipo de registro"
            >
              {OPCIONES_TIPO_EXTRA.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  className={`extra-card__tipo ${o.value === tipo ? "is-activo" : ""}`}
                  aria-pressed={o.value === tipo}
                  onClick={() => cambiarTipo(o.value)}
                >
                  {o.label}
                </button>
              ))}
            </fieldset>
            {esOtro && (
              <input
                className="extra-card__input extra-card__input--descripcion"
                type="text"
                maxLength={60}
                placeholder="Ej: Arreglo de tapa"
                value={descripcion}
                onChange={(e) => {
                  setDescripcion(e.target.value);
                  setErrorForm("");
                }}
              />
            )}
          </div>

          <TablaCofresExtra
            historial={historial}
            cargando={cargandoCofres}
            error={errorCofres ? getAppErrorMessage(errorCofres) : null}
            onReintentar={refetch}
            seleccion={seleccion}
            onToggle={onToggleCofre}
            onTogglePagina={onTogglePagina}
          />

          <div className="extra-card__grid">
            <div className="extra-card__bloque">
              <label className="extra-card__label" htmlFor="extra-trabajador">
                Trabajador
              </label>
              <Select
                id="extra-trabajador"
                size="lg"
                value={trabajadorId}
                onChange={(v) => {
                  setTrabajadorId(v);
                  setErrorForm("");
                }}
                options={opcionesTrabajador}
                placeholder={
                  cargandoTrabajadores
                    ? "Cargando trabajadores…"
                    : "Selecciona un trabajador"
                }
              />
            </div>

            <div className="extra-card__bloque">
              <label className="extra-card__label" htmlFor="extra-valor">
                Valor por cofre
              </label>
              <div className="extra-card__dinero">
                <span className="extra-card__prefijo" aria-hidden="true">
                  $
                </span>
                <input
                  id="extra-valor"
                  className="extra-card__input extra-card__input--dinero"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="0"
                  value={valor ? Number(valor).toLocaleString("es-CO") : ""}
                  onChange={(e) => {
                    setValor(e.target.value.replaceAll(/\D/g, ""));
                    setErrorForm("");
                  }}
                />
              </div>
            </div>
          </div>

          <p className="extra-card__error" role="alert">
            {errorForm}
          </p>

          <div className="extra-card__pie">
            <p className="extra-card__resumen">
              {seleccion.size === 0 ? (
                "Ningún cofre seleccionado"
              ) : (
                <>
                  {seleccion.size} {seleccion.size === 1 ? "cofre" : "cofres"} ×{" "}
                  {pesos(Number(valor) || 0)} = <strong>{pesos(total)}</strong>
                  {" · "}
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={limpiar}
                  >
                    Limpiar selección
                  </button>
                </>
              )}
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={registrar}
              disabled={creando}
            >
              {creando ? "Registrando…" : "Registrar"}
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
