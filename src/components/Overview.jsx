import { useState } from "react";
import { photos } from "../data/photos";
import Lightbox from "./Lightbox";
import PhotoImage from "./PhotoImage";

export default function Overview() {
  const [open, setOpen] = useState(null);

  return (
    <main className="overview-page">
      <div className="overview-grid">
        {photos.map((p, i) => (
          <PhotoImage
            key={p.id}
            src={p.src}
            alt={p.alt}
            loading="lazy"
            onClick={() => setOpen(i)}
          />
        ))}
      </div>

      {open !== null && (
        <Lightbox
          index={open}
          onClose={() => setOpen(null)}
          onNavigate={setOpen}
        />
      )}
    </main>
  );
}
