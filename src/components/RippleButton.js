import React, { useRef } from "react";

export default function RippleButton({ className = "", children, onClick, ...rest }) {
  const ref = useRef(null);

  const handleClick = (e) => {
    const btn = ref.current;
    if (!btn) return;
    const circle = document.createElement("span");
    circle.className = "ripple";
    const rect = btn.getBoundingClientRect();
    circle.style.left = `${e.clientX - rect.left - 5}px`;
    circle.style.top = `${e.clientY - rect.top - 5}px`;
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
    onClick?.(e);
  };

  return (
    <button ref={ref} className={`btn ${className}`} onClick={handleClick} {...rest}>
      {children}
    </button>
  );
}
