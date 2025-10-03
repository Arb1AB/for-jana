import React from "react";

export default function Dropdown({ open, onClose, items = [] }) {
  if (!open) return null;
  return (
    <div className="dropdown" role="menu" onMouseLeave={onClose}>
      {items.map((it, idx) => (
        <div
          className="dropdown-item"
          key={idx}
          onClick={() => {
            it.onClick?.();
            onClose?.();
          }}
        >
          <span>{it.label}</span>
          {it.right && <span className="small">{it.right}</span>}
        </div>
      ))}
    </div>
  );
}
