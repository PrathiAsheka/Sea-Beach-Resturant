import { useEffect, useRef } from "react";
import { lockScroll } from "../lib/motion";

/** Keep Tab focus inside a set of elements (wraps at both ends). */
export function trapTab(e, items) {
  items = [...items].filter(el => el && el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/**
 * Accessible modal: focus moves in, Tab is trapped, Esc and the backdrop close it,
 * and focus returns to the opener. `className` is "modal" or "lightbox" (styles).
 */
export default function Dialog({ open, onClose, label, className, onKey, children }) {
  const ref = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    lockScroll(true);
    ref.current.querySelector("button")?.focus();
    return () => {
      lockScroll(false);
      opener.current?.focus?.();
    };
  }, [open]);

  const onKeyDown = e => {
    if (e.key === "Escape") onClose();
    else if (e.key === "Tab") trapTab(e, ref.current.querySelectorAll("button, a[href]"));
    else onKey?.(e);
  };

  return (
    <div
      ref={ref}
      className={`${className}${open ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      aria-hidden={!open}
      onKeyDown={onKeyDown}
      onClick={e => { if (e.target === ref.current || e.target.closest(".lb-close")) onClose(); }}
    >
      {open && children}
    </div>
  );
}
