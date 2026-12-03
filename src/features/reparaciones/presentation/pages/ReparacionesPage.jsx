import { useState } from "react";
import Tabs from "../../../../components/tabs/Tabs";
import TabPanel from "../../../../components/tabs/TabPanel";
import CardExtraReparaciones from "../components/CardExtraReparasiones";
import CardHistorialReparaciones from "../components/CardHistorialReparaciones";

const ID = "reparaciones";
const PESTANAS = [
  { value: "crear", label: "Cofres por asignar", icon: "Package" },
  { value: "historial", label: "Historial de reparaciones", icon: "History" },
];

export default function ReparacionesPage() {
  const [activeTab, setActiveTab] = useState("crear");

  return (
    <div className="page-content-reparaciones">
      <div className="header-page">
        <h1 className="page-tittle">Reparaciones y empaques</h1>
        <p className="page-mini-info">
          Gestiona las reparaciones y empaques de los cofres
        </p>
      </div>

      <Tabs
        idBase={ID}
        label="Secciones de reparaciones"
        items={PESTANAS}
        value={activeTab}
        onChange={setActiveTab}
      />

      <TabPanel idBase={ID} value="crear" activo={activeTab}>
        <CardExtraReparaciones />
      </TabPanel>
      <TabPanel idBase={ID} value="historial" activo={activeTab}>
        <CardHistorialReparaciones />
      </TabPanel>
    </div>
  );
}
