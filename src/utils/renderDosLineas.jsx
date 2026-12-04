export const renderDosLineas = (
  principal,
  secundario,
  vacio = "Sin asignar",
) => (
  <div className="drawer-cofre__celda">
    <span className="drawer-cofre__celda-principal">{principal || "—"}</span>
    <span className="drawer-cofre__celda-secundaria">
      {secundario || vacio}
    </span>
  </div>
);
