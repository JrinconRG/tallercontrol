export default function TabPanel({ idBase = "tabs", value, activo, children }) {
  return (
    <div
      role="tabpanel"
      id={`${idBase}-panel-${value}`}
      aria-labelledby={`${idBase}-tab-${value}`}
      hidden={activo !== value}
    >
      {children}
    </div>
  );
}
