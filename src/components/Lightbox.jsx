import { useEffect, useCallback } from "react";
import { photos } from "../data/photos";
import PhotoImage from "./PhotoImage";

export default function Lightbox({ index, onClose, onNavigate }) {
  const next = useCallback(
    () => onNavigate((index + 1) % photos.length),
    [index, onNavigate]
  );
  const prev = useCallback(
    () => onNavigate((index - 1 + photos.length) % photos.length),
    [index, onNavigate]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // stop background scrolling
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [next, prev, onClose]);

  return (
    <div className="lightbox" onClick={onClose}>
      <PhotoImage
        src={photos[index].src}
        alt={photos[index].alt}
        onClick={(e) => e.stopPropagation()}
      />

      <button className="lb-close" onClick={onClose} aria-label="Close">✕</button>
      <button className="lb-arrow lb-left" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">‹</button>
      <button className="lb-arrow lb-right" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">›</button>

      <span className="lb-counter">{index + 1} / {photos.length}</span>
    </div>
  );
}