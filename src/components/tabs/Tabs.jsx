import { Icon } from "../ui/Icon";

export default function Tabs({
  items,
  value,
  onChange,
  label,
  idBase = "tabs",
}) {
  return (
    <div className="tabs-container" role="tablist" aria-label={label}>
      {items.map((item) => {
        const activa = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            id={`${idBase}-tab-${item.value}`}
            aria-selected={activa}
            aria-controls={`${idBase}-panel-${item.value}`}
            className={`tab-button ${activa ? "active" : ""}`}
            onClick={() => onChange(item.value)}
          >
            {item.icon && <Icon name={item.icon} size={16} />}
            {item.label}
            {item.count != null && (
              <span className="tab-button__count">{item.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
