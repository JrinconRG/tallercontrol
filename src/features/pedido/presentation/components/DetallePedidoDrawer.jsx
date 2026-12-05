import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import Drawer from "../../../../components/drawer/Drawer";
import Table from "../../../../components/Table/Table";
import SearchBar from "../../../../components/ui/seachBar";
import { formatFechaCorta } from "../../../../utils/formatearFechas";
import { agruparCofres } from "../../application/hooks/agruparCofres";
import { filtrarCofres } from "../../application/hooks/filtrarCofres";
import DatosClientePedido from "./DatosClientePedido";
import AccionesPedido from "./AccionesPedido";
import { COLUMNAS_PEDIDO } from "./ColumnasPedido";
import "./DetallePedidoDrawer.css";

// Con más filas que esto, aparece el buscador
const UMBRAL_BUSQUEDA = 12;

const textoCofres = (n) => `${n} ${n === 1 ? "cofre" : "cofres"}`;

export default function DetallePedidoDrawer({ pedido, onClose }) {
  const [busqueda, setBusqueda] = useState("");

  const cofres = useMemo(() => pedido.cofres ?? [], [pedido.cofres]);
  const gruposTodos = useMemo(() => agruparCofres(cofres), [cofres]);
  const cofresVisibles = useMemo(
    () => filtrarCofres(cofres, busqueda),
    [cofres, busqueda],
  );
  const gruposVisibles = useMemo(
    () => agruparCofres(cofresVisibles),
    [cofresVisibles],
  );

  const mostrarBusqueda = gruposTodos.length > UMBRAL_BUSQUEDA;
  const filtrando = busqueda.trim() !== "";

  const subtitulo = [
    formatFechaCorta(pedido.fecha),
    pedido.creadoPorNombre && `Preparado por ${pedido.creadoPorNombre}`,
  ]
    .filter(Boolean)
    .join(" · ");

  const renderDetalle = () => {
    if (cofres.length === 0) {
      return <p className="pedido-vacio">Este pedido no tiene cofres.</p>;
    }

    if (gruposVisibles.length === 0) {
      return (
        <div className="pedido-vacio">
          <p>Ningún cofre coincide con “{busqueda.trim()}”.</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setBusqueda("")}
          >
            Limpiar búsqueda
          </button>
        </div>
      );
    }

    return (
      <Table
        tableClassName="pedido-table"
        columns={COLUMNAS_PEDIDO}
        data={gruposVisibles}
        rowKey="id"
        rowClassName={(grupo) =>
          grupo.primeroDeReferencia ? "pedido-fila--grupo" : ""
        }
      />
    );
  };

  return (
    <Drawer
      titulo={`Pedido N° ${pedido.id}`}
      subtitulo={subtitulo}
      onClose={onClose}
    >
      <div className="pedido-contenido">
        <DatosClientePedido
          nombre={pedido.clienteNombre}
          celular={pedido.clienteCelular}
          direccion={pedido.clienteDireccion}
        />

        {/* Siempre el pedido completo, aunque haya una búsqueda activa */}
        <AccionesPedido pedido={pedido} grupos={gruposTodos} />

        <section>
          <div className="pedido-seccion">
            <h4 className="pedido-seccion__titulo">Detalle del pedido</h4>
            <span className="pedido-seccion__resumen">
              {filtrando
                ? `${cofresVisibles.length} de ${textoCofres(cofres.length)}`
                : textoCofres(cofres.length)}
            </span>
          </div>

          {mostrarBusqueda && (
            <div className="pedido-busqueda">
              <SearchBar
                value={busqueda}
                onChange={setBusqueda}
                placeholder="Buscar por código, referencia o color"
              />
            </div>
          )}

          {renderDetalle()}

          {gruposVisibles.length > 0 && (
            <p className="pedido-total">
              <span>
                {filtrando ? "Cofres encontrados" : "Total de cofres"}
              </span>
              <strong>{cofresVisibles.length}</strong>
            </p>
          )}
        </section>
      </div>
    </Drawer>
  );
}

DetallePedidoDrawer.propTypes = {
  pedido: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    clienteNombre: PropTypes.string,
    clienteCelular: PropTypes.string,
    clienteDireccion: PropTypes.string,
    creadoPorNombre: PropTypes.string,
    fecha: PropTypes.string,
    cofres: PropTypes.array,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};
