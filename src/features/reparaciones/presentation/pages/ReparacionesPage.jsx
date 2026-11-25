import CardExtraReparaciones from "../components/CardExtraReparasiones";

export default function ReparacionesPage() {
  return (
    <div className="page-content-reparaciones">
      <div className="header-page">
        <h1 className="page-tittle">Reparaciones y empaques</h1>
        <p className="page-mini-info">
          Gestiona las reparaciones y empaques de los cofres
        </p>
      </div>
      <CardExtraReparaciones />
    </div>
  );
}
