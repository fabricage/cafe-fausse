import { useState } from "react";

/**
 * Gallery page — responsive CSS Grid of local photos.
 * Lightbox: click an image to open a larger overlay; click the overlay to close.
 * React state only — no third-party lightbox libraries.
 *
 * Photo files live in frontend/public/gallery/. Vite serves that folder from
 * the site root, so Dish1.jpg is requested as /gallery/Dish1.jpg. A src that
 * starts with / is a path on this website, which is why the pictures load
 * on localhost. The filename in src must match the file on disk, including
 * capital letters.
 */

const IMAGES = [
  { src: "/gallery/Dish1.jpg", alt: "Chef pouring sauce over a plated dish" },
  { src: "/gallery/dish2.jpg", alt: "Main course with herbs and sauce" },
  { src: "/gallery/dining-room.jpg", alt: "Dining room beside tall windows" },
  { src: "/gallery/dessert.jpg", alt: "Chocolate dessert in a glass" },
  { src: "/gallery/wine.jpg", alt: "White wine poured at the table" },
  { src: "/gallery/chef-table.jpg", alt: "Chefs finishing plates in the kitchen" },
  { src: "/gallery/amuse-buche.jpg", alt: "Salmon amuse-bouche" },
  { src: "/gallery/patio-view.jpg", alt: "Long dining table under ring lights" },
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
