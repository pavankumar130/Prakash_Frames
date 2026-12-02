import { useEffect, useState } from "react";
import UTIF from "utif";

const isTiff = (src) => /\.(?:tif|tiff)(?:$|[?#])/i.test(src);

export default function PhotoImage({ src, alt, loading, ...props }) {
  const [decodedSrc, setDecodedSrc] = useState(() => (isTiff(src) ? null : src));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isTiff(src)) {
      setDecodedSrc(src);
      setError(null);
      return undefined;
    }

    let active = true;
    let objectUrl;
    const controller = new AbortController();

    const decode = async () => {
      try {
        const response = await fetch(src, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const buffer = await response.arrayBuffer();
        const ifds = UTIF.decode(buffer);
        if (ifds.length === 0) {
          throw new Error("The TIFF file contains no images");
        }

        UTIF.decodeImage(buffer, ifds[0]);
        const { width, height } = ifds[0];
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("Could not create a canvas rendering context");
        }

        const rgba = UTIF.toRGBA8(ifds[0]);
        const imageData = new ImageData(
          new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, rgba.byteLength),
          width,
          height
        );
        context.putImageData(imageData, 0, 0);

        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) {
          throw new Error("Could not convert the TIFF image for display");
        }

        objectUrl = URL.createObjectURL(blob);
        if (active) {
          setDecodedSrc(objectUrl);
          setError(null);
        }
      } catch (decodeError) {
        if (active) {
          console.error(`Failed to load TIFF image: ${src}`, decodeError);
          setError(decodeError);
        }
      }
    };

    setDecodedSrc(null);
    setError(null);
    decode();

    return () => {
      active = false;
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  if (error) {
    return (
      <span {...props} role="img" aria-label={`${alt}: failed to load`}>
        Unable to load image
      </span>
    );
  }

  if (!decodedSrc) {
    return <span {...props} role="status">Loading image…</span>;
  }

  return <img src={decodedSrc} alt={alt} loading={loading} {...props} />;
}
