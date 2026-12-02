import "./PropertyDetails.css";
import { useParams, Link } from "react-router-dom";
import { properties } from "../data/properties";
import { useEffect, useState } from "react";
import Compass from "./Compass";

function PropertyDetails() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(null);

  const property = properties.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImage(null);
  }, [id]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (!property) {
    return (
      <main className="property__details">
        <h1>Property not found.</h1>
        <Link to="/">Return Home</Link>
      </main>
    );
  }

  const gallery = [
    ...new Set([
      ...(property.afterImages || []),
      ...(property.archiveImages || []),
    ]),
  ];

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  const renderGallery = (images) => (
    <div className="property__gallery">
      {images.map((image, index) => (
        <button
          key={`${image}-${index}`}
          className="property__gallery-item"
          onClick={() => setSelectedImage(image)}
        >
          <img
            src={image}
            alt={`${property.title} — photograph ${index + 1}`}
            loading="lazy"
          />
        </button>
      ))}
    </div>
  );

  return (
    <main className="property__details">
      <Link to="/#projects" className="property__back">
        ← Back to Properties
      </Link>

      <header className="property__heading">
        <p className="section__eyebrow">
          RESIDENTIAL DEVELOPMENT
        </p>
        <h1>{property.title}</h1>
        <p className="property__location">
          {property.location}
        </p>
      </header>

      <div className="property__hero">
        <img
          src={property.coverImage}
          alt={property.title}
        />
      </div>

      <section className="property__overview">
        <p className="section__eyebrow">THE PROJECT</p>
        <h2>Project Overview</h2>
        <p>{property.description}</p>

        <div className="property__financials">
          {property.purchasePrice != null && (
            <div>
              <span>Acquisition</span>
              <h3>{formatPrice(property.purchasePrice)}</h3>
            </div>
          )}

          {property.salePrice != null && (
            <div>
              <span>Resale</span>
              <h3>{formatPrice(property.salePrice)}</h3>
            </div>
          )}
        </div>
      </section>

      <div className="section__divider">
        <span></span>
        <span className="section__divider-mark">
          <Compass />
        </span>
        <span></span>
      </div>

      {property.beforeImages?.length > 0 && (
        <section className="property__gallery-section">
          <p className="section__eyebrow">
            THE ORIGINAL PROPERTY
          </p>
          <h2>Before</h2>
          {renderGallery(property.beforeImages)}
        </section>
      )}

      {gallery.length > 0 && (
        <section className="property__gallery-section">
          <p className="section__eyebrow">
            THE TRANSFORMATION
          </p>
          <h2>Property Gallery</h2>
          {renderGallery(gallery)}
        </section>
      )}

      <Link to="/#projects" className="property__back">
        ← Explore More Properties
      </Link>

      {selectedImage && (
        <div
          className="property__lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged property photograph"
        >
          <button
            className="property__lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close photograph"
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt={property.title}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}

export default PropertyDetails;