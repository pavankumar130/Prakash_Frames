import { useEffect, useState, useCallback } from "react";
import { photos } from "../data/photos";
import PhotoImage from "./PhotoImage";

export default function Slideshow() {
  const getIndex = () => {
    const n = parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isInteger(n) && n >= 1 && n <= photos.length ? n - 1 : 0;
  };

  const [index, setIndex] = useState(getIndex);
  const [prevIndex, setPrevIndex] = useState(null);
  const [direction, setDirection] = useState(1);
  const [view, setView] = useState("single"); // "single" | "grid"

  useEffect(() => {
    if (view === "single") window.location.hash = String(index + 1);
    const onHash = () => setIndex(getIndex());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [index, view]);

  // Preload the next image so it is ready before the transition starts.
  useEffect(() => {
    const nextPhoto = photos[(index + 1) % photos.length];
    if (/\.(?:tif|tiff)(?:$|[?#])/i.test(nextPhoto.src)) return;

    const img = new Image();
    img.src = nextPhoto.src;
  }, [index]);

  const goTo = useCallback(
    (i, movement = 1) => {
      setPrevIndex(index);
      setDirection(movement);
      setIndex(((i % photos.length) + photos.length) % photos.length);
    },
    [index]
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => {
    const onKey = (e) => {
      if (view !== "single") return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, view]);

  useEffect(() => {
    if (prevIndex === null) return;
    const t = setTimeout(() => setPrevIndex(null), 700);
    return () => clearTimeout(t);
  }, [prevIndex]);

  const toggleView = (e) => {
    e.stopPropagation();
    setView((v) => (v === "single" ? "grid" : "single"));
  };

  /* ---------- GRID VIEW ---------- */
  if (view === "grid") {
    return (
      <main className="home-grid" onClick={() => setView("single")}>
        <div className="grid-inner" onClick={(e) => e.stopPropagation()}>
          {photos.map((p, i) => (
            <PhotoImage
              key={p.id}
              src={p.src}
              alt={p.alt}
              loading="lazy"
              onClick={() => {
                setIndex(i);
                setView("single");
              }}
            />
          ))}
        </div>
        {/* toolbar: switch back to single view */}
        <div className="slide-toolbar">
          <button className="tool-btn" onClick={toggleView}>✕ Close grid</button>
        </div>
      </main>
    );
  }

  /* ---------- SINGLE VIEW ---------- */
  return (
    <div className="slideshow">
      <div className="stage">
        {prevIndex !== null && (
          <PhotoImage
            className={`slide slide-exit-${direction > 0 ? "forward" : "backward"}`}
            src={photos[prevIndex].src}
            alt=""
            aria-hidden="true"
          />
        )}
        <PhotoImage
          className={`slide slide-enter-${direction > 0 ? "forward" : "backward"}`}
          key={photos[index].src}
          src={photos[index].src}
          alt={photos[index].alt}
        />
      </div>

      {/* toolbar: prev / number / next + grid toggle */}
      <div className="slide-toolbar">
        <button className="tool-btn" onClick={(e) => { e.stopPropagation(); prev(); }}>← Previous</button>
        <span className="counter">
          {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </span>
        <button className="tool-btn" onClick={(e) => { e.stopPropagation(); next(); }}>Next →</button>
        <button className="tool-btn grid-toggle" onClick={toggleView} aria-label="Grid view">
          ⊞
        </button>
      </div>
    </div>
  );
}