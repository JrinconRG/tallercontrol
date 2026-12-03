import { useState } from "react";
import Tabs from "../../../../components/tabs/Tabs";
import TabPanel from "../../../../components/tabs/TabPanel";
import TablaProcesosSinAsignar from "../components/TablaProcesosSinAsignar";
import TablaHistorialPedidos from "../../../pedido/presentation/components/TablaHistorialPedidos";
import "./ProcesosTerminados.css";

const ID = "procesos-terminados";
const PESTANAS = [
  { value: "pendientes", label: "Cofres por asignar", icon: "Package" },
  { value: "pedidos", label: "Historial de pedidos", icon: "History" },
];

export default function ProcesosTerminados() {
  const [activeTab, setActiveTab] = useState("pendientes");

  return (
    <div className="page-content-procesos-terminados">
      <div className="header-page">
        <h1 className="page-tittle">Procesos terminados</h1>
        <p className="page-mini-info">
          Asigna cada cofre terminado a su cliente correspondiente o revisa el
          historial de pedidos.
        </p>
      </div>

      <Tabs
        idBase={ID}
        label="Secciones de procesos terminados"
        items={PESTANAS}
        value={activeTab}
        onChange={setActiveTab}
      />

      <TabPanel idBase={ID} value="pendientes" activo={activeTab}>
        <TablaProcesosSinAsignar />
      </TabPanel>

      <TabPanel idBase={ID} value="pedidos" activo={activeTab}>
        {activeTab === "pedidos" && <TablaHistorialPedidos />}
      </TabPanel>
    </div>
  );
}
