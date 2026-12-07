import PanelColores from "../components/PanelColores";
import PanelFases from "../components/PanelFases";
import "./ConfiguracionProduccionPage.css";

export default function ConfiguracionProduccionPage() {
  return (
    <section className="config-produccion">
      <div className="config-produccion-header-title">
        <h1 className="page-tittle">Configuración de producción</h1>
        <p className="page-mini-info">
          Define los colores de los cofres y las fases por las que pasa cada
          uno. Los cambios aplican a los cofres que crees desde ahora.
        </p>
      </div>

      <div className="config-produccion__grid">
        <PanelColores />
        <PanelFases />
      </div>
    </section>
  );
}
