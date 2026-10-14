import { useState } from "react";

/**
 * Gallery page — responsive CSS Grid of images from public/gallery/.
 * Lightbox: click an image to open a larger overlay; click the overlay to close.
 * React state only — no third-party lightbox libraries.
 *
 * Files live in frontend/public/gallery/ and are served from /gallery/...
 */

const IMAGES = [
  { src: "/gallery/dish-1.jpg", alt: "Signature starter plating" },
  { src: "/gallery/dish-2.jpg", alt: "Main course presentation" },
  { src: "/gallery/dining-room.jpg", alt: "Candlelit dining room" },
  { src: "/gallery/dessert.jpg", alt: "Seasonal dessert" },
  { src: "/gallery/wine.jpg", alt: "Wine cellar detail" },
  { src: "/gallery/chef-table.jpg", alt: "Chef’s table setting" },
  { src: "/gallery/amuse.jpg", alt: "Amuse-bouche" },
  { src: "/gallery/patio.jpg", alt: "Evening patio view" },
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
