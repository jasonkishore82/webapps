import { useEffect, useRef } from "react";
import { illustrations } from "../illustrations/index.js";

export default function InfoModal({ site, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const Art = illustrations[site.art];

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the dialog.
      const focusable = dialogRef.current.querySelectorAll("button, a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>
        {Art && (
          <div className="modal-art">
            <Art slice />
          </div>
        )}
        {site.category && <span className="modal-tag">{site.category}</span>}
        <h2 id="modal-title">{site.name}</h2>
        <p className="modal-body">{site.description}</p>
        <a className="modal-go" href={site.url} target="_blank" rel="noopener noreferrer">
          Go to website <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
