import { useCallback, useEffect, useRef, useState } from "react";

export function usePopover() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const alClicFuera = (e) => {
      const dentro =
        panelRef.current?.contains(e.target) ||
        triggerRef.current?.contains(e.target);
      if (!dentro) setOpen(false);
    };

    const alPresionarTecla = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", alClicFuera);
    document.addEventListener("keydown", alPresionarTecla);
    return () => {
      document.removeEventListener("pointerdown", alClicFuera);
      document.removeEventListener("keydown", alPresionarTecla);
    };
  }, [open]);

  return { open, toggle, close, triggerRef, panelRef };
}
