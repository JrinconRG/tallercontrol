import { useMemo, useState } from "react";
import Card from "../../../../components/card/Card";
import Table from "../../../../components/Table/Table";
import Pagination from "../../../../components/pagination/Pagination";
import SearchBar from "../../../../components/ui/seachBar";
import Select from "../../../../components/ui/select";
import { usePagination } from "../../../../hooks/usePagination";
import { obtenerIniciales } from "../../../../utils/ObtenerIniciales";
import { useToast } from "../../../../hooks/useToast";
import { useObtenerHistorialProcesos } from "../../../procesos/application/hooks/useObtenerHistorialProcesos";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import {
  OPCIONES_TIPO_EXTRA,
  TIPOS_EXTRA,
} from "../../domain/entities/ExtraCofre";
import { useCrearExtras } from "../../application/hooks/useCrearExtras";
import { useTrabajadoresSelect } from "../../../Trabajadores/application/hooks/useTrabajadoresSelect";
import "./Reparaciones.css";

const CLAVE_VALOR = "extras:ultimo-valor:";

// Último valor usado por tipo (solo comodidad; si el storage falla no pasa nada)
const leerUltimoValor = (tipo) => {
  try {
    return localStorage.getItem(CLAVE_VALOR + tipo) ?? "";
  } catch {
    return "";
  }
};
const guardarUltimoValor = (tipo, valor) => {
  try {
    localStorage.setItem(CLAVE_VALOR + tipo, String(valor));
  } catch {
    /* sin storage: se ignora */
  }
};

const pesos = (n) => `$${Math.round(n).toLocaleString("es-CO")}`;

export default function CardExtraReparaciones() {
  const { showSuccess, showError } = useToast();
  const { historial, loading: cargandoCofres } = useObtenerHistorialProcesos();
  const { trabajadoresSelect: trabajadores } = useTrabajadoresSelect();
  const { crearExtras, creando } = useCrearExtras();

  const [tipo, setTipo] = useState(TIPOS_EXTRA.PINTURA);
  const [descripcion, setDescripcion] = useState("");
  const [trabajadorId, setTrabajadorId] = useState("");
  const [valor, setValor] = useState(() =>
    leerUltimoValor(TIPOS_EXTRA.PINTURA),
  );
  const [busqueda, setBusqueda] = useState("");
  const [seleccion, setSeleccion] = useState(() => new Set());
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

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    const terminados = historial.filter((p) => p.estaFinalizado());
    if (!q) return terminados;
    return terminados.filter((p) =>
      [p.codigoCofre, p.referenciaNombre, p.color]
        .filter(Boolean)
        .some((txt) => String(txt).toLowerCase().includes(q)),
    );
  }, [historial, busqueda]);

  const {
    page,
    limit,
    totalItems,
    paginatedData,
    setPage,
    setLimit,
    resetPage,
  } = usePagination(filtrados, 10);

  const total = seleccion.size * (Number(valor) || 0);
  const paginaCompleta =
    paginatedData.length > 0 && paginatedData.every((p) => seleccion.has(p.id));

  const cambiarTipo = (nuevo) => {
    setTipo(nuevo);
    setValor(leerUltimoValor(nuevo));
    setErrorForm("");
  };

  const alternar = (id) => {
    setSeleccion((prev) => {
      const sig = new Set(prev);
      if (sig.has(id)) sig.delete(id);
      else sig.add(id);
      return sig;
    });
    setErrorForm("");
  };

  // Marca o desmarca todos los cofres de la página visible
  const alternarPagina = () => {
    setSeleccion((prev) => {
      const sig = new Set(prev);
      paginatedData.forEach((p) =>
        paginaCompleta ? sig.delete(p.id) : sig.add(p.id),
      );
      return sig;
    });
    setErrorForm("");
  };

  const columnas = [
    {
      key: "seleccion",
      width: 48,
      label: (
        <input
          type="checkbox"
          aria-label="Seleccionar todos los cofres de la página"
          checked={paginaCompleta}
          onChange={alternarPagina}
        />
      ),
      render: (p) => (
        <input
          type="checkbox"
          aria-label={`Seleccionar ${p.codigoCofre}`}
          checked={seleccion.has(p.id)}
          onChange={() => alternar(p.id)}
          onClick={(e) => e.stopPropagation()} // el clic en la fila ya alterna
        />
      ),
    },
    { key: "codigoCofre", label: "Código" },
    { key: "referenciaNombre", label: "Referencia" },
    {
      key: "color",
      label: "Color",
      render: (p) =>
        p.color ? (
          <span
            style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: p.colorHex,
              }}
            />
            {p.color}
          </span>
        ) : (
          "—"
        ),
    },
  ];

  const validar = () => {
    if (seleccion.size === 0) return "Selecciona al menos un cofre";
    if (esOtro && !descripcion.trim()) return "Escribe el nombre del trabajo";
    if (!trabajadorId) return "Elige a quién se le paga";
    if (!(Number(valor) > 0)) return "Escribe un valor mayor a cero";
    return "";
  };

  const registrar = async () => {
    const mensaje = validar();
    if (mensaje) {
      setErrorForm(mensaje);
      return;
    }
    try {
      const creados = await crearExtras({
        tipo,
        descripcion,
        trabajadorId,
        valor,
        procesoIds: [...seleccion],
      });
      guardarUltimoValor(tipo, valor);
      showSuccess(
        `${creados} ${creados === 1 ? "registro creado" : "registros creados"}. Saldrán en la próxima nómina.`,
      );
      setSeleccion(new Set());
      setDescripcion("");
      setErrorForm("");
    } catch (error) {
      showError(getAppErrorMessage(error));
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

          <div className="extra-card__bloque">
            <span className="extra-card__label">Cofres terminados</span>
            <SearchBar
              value={busqueda}
              onChange={(v) => {
                setBusqueda(v);
                resetPage();
              }}
              placeholder="Buscar por código, referencia o color"
            />
            {cargandoCofres && (
              <p className="extra-card__vacio">Cargando cofres…</p>
            )}
            {!cargandoCofres && totalItems === 0 && (
              <p className="extra-card__vacio">
                No hay cofres terminados que coincidan.
              </p>
            )}
          </div>

          {!cargandoCofres && totalItems > 0 && (
            <div className="extra-card__tabla">
              <Table
                columns={columnas}
                data={paginatedData}
                rowKey="id"
                onRowClick={(p) => alternar(p.id)}
                rowClassName={(p) =>
                  seleccion.has(p.id) ? "row-selected" : ""
                }
              />
              <Pagination
                totalItems={totalItems}
                limit={limit}
                page={page}
                onPageChange={setPage}
                onLimitChange={setLimit}
              />
            </div>
          )}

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
                placeholder="Selecciona un trabajador"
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
                </>
              )}
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={registrar}
              disabled={creando}
            >
              {creando
                ? "Registrando…"
                : seleccion.size > 0
                  ? `Registrar ${seleccion.size}`
                  : "Registrar"}
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
