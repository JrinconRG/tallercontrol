import { detectarCambios } from "../../../../utils/construirMatrizTarifas";
import { useObtenerTarifas } from "../../application/hooks/useObtenerTarifas";
import { useGuardarTarifas } from "../../application/hooks/useGuardarTarifas";
import { useTrabajadoresSelect } from "../../../Trabajadores/application/hooks/useTrabajadoresSelect";
import Table from "../../../../components/Table/Table";
import TableHeader from "../../../../components/Table/TableHeader";
import Card from "../../../../components/card/Card";
import {
  calcularPosicionCursorTarifa,
  formatearTarifa,
  normalizarEntradaTarifa,
} from "../../utils/tarifaInput";
import "./Tarifas.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useToast } from "../../../../hooks/useToast";
import { getAppErrorMessage } from "../../../../shared/errors/getAppErrorMessage";
import { obtenerIniciales } from "../../../../utils/ObtenerIniciales";

export default function Tarifas() {
  const [trabajadorId, setTrabajadorId] = useState("");

  const [matrizEditable, setMatrizEditable] = useState({});
  const [matrizOriginal, setMatrizOriginal] = useState({});
  const [celdaEnEdicion, setCeldaEnEdicion] = useState(null);
  const inputTarifaRef = useRef(null);
  const posicionCursorRef = useRef(null);
  const { showSuccess, showError, showInfo } = useToast();

  useLayoutEffect(() => {
    if (posicionCursorRef.current === null || !inputTarifaRef.current) return;

    inputTarifaRef.current.setSelectionRange(
      posicionCursorRef.current,
      posicionCursorRef.current,
    );
    posicionCursorRef.current = null;
  }, [matrizEditable]);

  // hook Obtener tarifas y trabajadores
  const {
    cargos,
    referencias,
    precios,
    loading: tarifasLoading,
    error: tarifasError,
  } = useObtenerTarifas(trabajadorId);

  //hook para crear tarifas
  const guardarTarifasMutation = useGuardarTarifas(trabajadorId);

  // hook para obtener trabajadores para el select
  const { trabajadoresSelect, loading: trabajadoresLoading } =
    useTrabajadoresSelect();

  const opcionesTrabajadores = trabajadoresSelect.map((trabajador) => ({
    ...trabajador,
    iniciales: obtenerIniciales(trabajador.label),
  }));

  console.log("trabajadoresSelect:", trabajadoresSelect);

  const cambiosPendientes = detectarCambios(
    matrizOriginal,
    matrizEditable,
  ).length;

  // Sincronizar matriz editable cuando cambian los precios
  useEffect(() => {
    if (!precios || Object.keys(precios).length === 0) return;
    setMatrizEditable(structuredClone(precios));
    setMatrizOriginal(structuredClone(precios));
  }, [precios]);

  const data = referencias.map((ref) => {
    const fila = { referencia: ref.nombre, cofreId: ref.id };
    cargos.forEach((cargo) => {
      fila[cargo.id] = matrizEditable?.[ref.id]?.[cargo.id] ?? "";
    });
    return fila;
  });

  // Construir columnas para la tabla a partir de cargos
  const columns = [
    {
      key: "referencia",
      label: "Referencia",
    },

    ...cargos.map((cargo) => ({
      key: String(cargo.id),
      label: cargo.nombre,
      render: (row) => {
        const celda = `${row.cofreId}-${cargo.id}`;
        const valor = row[cargo.id] ?? "";
        const estaEnEdicion = celdaEnEdicion === celda;

        return (
          <div className="input-precio-wrapper">
            <span className="input-precio-simbolo">$</span>
            <input
              type="text"
              inputMode="decimal"
              ref={estaEnEdicion ? inputTarifaRef : null}
              value={formatearTarifa(valor)}
              placeholder="0"
              onFocus={() => setCeldaEnEdicion(celda)}
              onBlur={() => setCeldaEnEdicion(null)}
              onKeyDown={(e) => {
                if (["e", "E", "+", "-"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              onPaste={(e) => {
                if (!/^[\d.,]*$/.test(e.clipboardData.getData("text"))) {
                  e.preventDefault();
                }
              }}
              onChange={(e) => {
                const entrada = e.target.value;
                const posicionCursor = e.target.selectionStart ?? entrada.length;
                const valorNormalizado = normalizarEntradaTarifa(entrada);
                const valorFormateado = formatearTarifa(valorNormalizado);

                posicionCursorRef.current = calcularPosicionCursorTarifa(
                  entrada,
                  posicionCursor,
                  valorFormateado,
                );
                handleChange(row.cofreId, cargo.id, valorNormalizado);
              }}
              className={
                valor !== null && valor !== ""
                  ? "input-con-precio"
                  : "input-sin-precio"
              }
            />
          </div>
        );
      },
    })),
  ];

  // 🔹 Cambio en celda
  function handleChange(cofreId, cargoId, valor) {
    setMatrizEditable((prev) => ({
      ...prev,
      [cofreId]: {
        ...prev[cofreId],
        [cargoId]: valor,
      },
    }));
  }

  // 🔹 Guardar cambios
  function handleGuardar() {
    const cambios = detectarCambios(matrizOriginal, matrizEditable);

    if (cambios.length === 0) {
      showInfo("Sin cambios", "No hay tarifas pendientes por guardar.");
      return;
    }

    guardarTarifasMutation.mutate(cambios, {
      onSuccess: () => {
        showSuccess(
          "Tarifas actualizadas",
          `${cambios.length} tarifa${cambios.length !== 1 ? "s" : ""} actualizada${cambios.length !== 1 ? "s" : ""} correctamente.`,
        );
        setMatrizOriginal(structuredClone(matrizEditable));
      },
      onError: (error) => {
        showError(
          "No se pudieron guardar las tarifas",
          getAppErrorMessage(error),
        );
      },
    });
  }
  if (tarifasLoading || trabajadoresLoading)
    return <p>Cargando tarifas y trabajadores...</p>;

  if (tarifasError || guardarTarifasMutation.error)
    return <p>Error cargando tarifas y trabajadores...</p>;

  return (
    <div className="page-content-tarifas">
      <div className="header-page">
        <h1 className="page-tittle">Tarifas</h1>
        <p className="page-mini-info">Precios por referencia y cargo</p>
      </div>

      <Card className="card-tarifas" style={{ backgroundColor: "#ffffff" }}>
        <TableHeader
          filters={[
            {
              name: "trabajador",
              value: trabajadorId,
              onChange: setTrabajadorId,
              placeholder: "Seleccionar trabajador...",
              options: opcionesTrabajadores,
            },
          ]}
          extraContent={
            cambiosPendientes > 0 ? (
              <span className="badge-cambios">
                {cambiosPendientes} cambio{cambiosPendientes > 1 ? "s" : ""} sin
                guardar
              </span>
            ) : null
          }
          actions={
            cambiosPendientes > 0
              ? [
                  {
                    name: "guardar",
                    label: guardarTarifasMutation.isPending
                      ? "Guardando..."
                      : "Guardar",
                    onClick: handleGuardar,
                    disabled: guardarTarifasMutation.isPending,
                    className: "btn-primary",
                  },
                ]
              : []
          }
        />
        {trabajadorId && <Table columns={columns} data={data} />}
      </Card>
    </div>
  );
}
