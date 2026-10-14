import { useState } from "react";

/**
 * Gallery page — responsive CSS Grid of local photos.
 * Lightbox: click an image to open a larger overlay; click the overlay to close.
 * React state only — no third-party lightbox libraries.
 *
 * Photo files live in frontend/public/gallery/. Vite serves that folder from
 * the site root, so dish-1.jpg is requested as /gallery/dish-1.jpg. A src
 * that starts with / does not need https://, which is why the pictures load
 * on localhost even with no outside image service.
 *
 * Photos are from Unsplash (free to use). Alt text describes the picture.
 */

const IMAGES = [
  { src: "/gallery/dish-1.jpg", alt: "Plated salad starter" },
  { src: "/gallery/dish-2.jpg", alt: "Salmon main course" },
  { src: "/gallery/dining-room.jpg", alt: "Dining room with set tables" },
  { src: "/gallery/dessert.jpg", alt: "Strawberry dessert jars" },
  { src: "/gallery/wine.jpg", alt: "Guests toasting with red wine" },
  { src: "/gallery/chef-table.jpg", alt: "A plated course served at the table" },
  { src: "/gallery/amuse.jpg", alt: "Shared starter plate with bread" },
  { src: "/gallery/patio.jpg", alt: "Restaurant dining room and open kitchen" },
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
