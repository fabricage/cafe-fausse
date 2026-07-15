import { useState } from "react";

/**
 * Gallery page — responsive CSS Grid of placeholder images.
 * Lightbox: click an image to open a larger overlay; click the overlay to close.
 * React state only — no third-party lightbox libraries.
 */

const IMAGES = [
  { src: "https://placehold.co/600x400?text=Dish+1", alt: "Signature starter plating" },
  { src: "https://placehold.co/600x400?text=Dish+2", alt: "Main course presentation" },
  { src: "https://placehold.co/600x400?text=Dining+Room", alt: "Candlelit dining room" },
  { src: "https://placehold.co/600x400?text=Dessert", alt: "Seasonal dessert" },
  { src: "https://placehold.co/600x400?text=Wine+Cellar", alt: "Wine cellar detail" },
  { src: "https://placehold.co/600x400?text=Chef+Table", alt: "Chef’s table setting" },
  { src: "https://placehold.co/600x400?text=Amuse", alt: "Amuse-bouche" },
  { src: "https://placehold.co/600x400?text=Patio", alt: "Evening patio view" },
];

function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section className="section">
      <div className="container">
        <header className="page-header">
          <h1>Gallery</h1>
          <p>A glimpse of the room, the plate, and the evening ahead.</p>
        </header>

        <div className="gallery-grid">
          {IMAGES.map((image) => (
            <button
              key={image.src}
              type="button"
              className="gallery-item"
              onClick={() => setLightbox(image)}
              aria-label={`Open larger view: ${image.alt}`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {/* Overlay lightbox — click anywhere on the overlay to close */}
      {lightbox && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <img src={lightbox.src} alt={lightbox.alt} />
        </div>
      )}
    </section>
  );
}

export default Gallery;
