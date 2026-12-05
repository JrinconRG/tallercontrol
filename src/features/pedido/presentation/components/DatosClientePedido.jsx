import PropTypes from "prop-types";
import { Icon } from "../../../../components/ui/Icon";

export default function DatosClientePedido({ nombre, celular, direccion }) {
  const datos = [
    { etiqueta: "Cliente", icono: "User", valor: nombre },
    { etiqueta: "Celular", icono: "Phone", valor: celular },
    { etiqueta: "Dirección", icono: "MapPin", valor: direccion },
  ];

  return (
    <dl className="pedido-cliente">
      {datos.map(({ etiqueta, icono, valor }) => (
        <div key={etiqueta}>
          <dt>
            <Icon name={icono} size={14} />
            {etiqueta}
          </dt>
          <dd>{valor || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

DatosClientePedido.propTypes = {
  nombre: PropTypes.string,
  celular: PropTypes.string,
  direccion: PropTypes.string,
};
