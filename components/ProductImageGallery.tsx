"use client";

import { useState } from "react";

export default function ProductImageGallery({ images, name }: { images: string[]; name: string }) {
  const safeImages = images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const activeImage = safeImages[activeIndex] ?? safeImages[0];

  if (!activeImage) return null;

  function moveZoom(event: React.MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setOrigin({
      x: Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)),
    });
  }

  return <div className="product-gallery">
    <div
      className={`product-gallery-image product-zoom-frame${zoom ? " is-zoomed" : ""}`}
      onMouseEnter={() => setZoom(true)}
      onMouseLeave={() => setZoom(false)}
      onMouseMove={moveZoom}
      onClick={() => setZoom((value) => !value)}
      role="button"
      tabIndex={0}
      aria-label="Hover or tap to magnify product image"
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setZoom((value) => !value); }}
    >
      <img
        src={activeImage}
        alt={`${name} image ${activeIndex + 1}`}
        style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
        draggable={false}
      />
      <span className="product-zoom-hint">{zoom ? "MOVE TO INSPECT" : "HOVER TO MAGNIFY"} <span>⌕</span></span>
    </div>
    {safeImages.length > 1 && <div className="product-gallery-thumbnails" aria-label="More product images">
      {safeImages.map((image, index) => <button
        key={image + index}
        type="button"
        className={index === activeIndex ? "active" : ""}
        onClick={() => { setActiveIndex(index); setZoom(false); }}
        aria-label={`Show product image ${index + 1}`}
        aria-pressed={index === activeIndex}
      ><img src={image} alt="" /></button>)}
    </div>}
  </div>;
}
