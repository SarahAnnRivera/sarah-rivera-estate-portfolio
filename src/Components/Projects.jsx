import "./Projects.css";
import Reveal from "./Reveal";
import Compass from "./Compass";
import { properties } from "../data/properties";
import { Link } from "react-router-dom";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section__divider">
        <span></span>
        <span className="section__divider-mark">
          <Compass />
        </span>
        <span></span>
      </div>

      <div className="projects__header">
        <p className="section__eyebrow">
          SELECTED PROPERTIES
        </p>
        <h2>A portfolio of transformation.</h2>
        <p className="projects__intro">
          A selection of residential developments,
          renovations and architectural transformations
          across Rhode Island.
        </p>
      </div>

      <div className="projects__grid">
        {properties.map((property, index) => (
          <Reveal key={property.id} delay={index * 180}>
            <article className="project__card">
              <div className="project__image">
                <img
                  src={property.coverImage}
                  alt={property.title}
                  loading="lazy"
                />

                <div className="project__overlay">
                  <div className="project__overlay-content">
                    <p>{property.location}</p>
                    <h3>{property.title}</h3>
                    <p>{property.description}</p>

                    <div className="project__links">
                      <Link to={`/property/${property.id}`}>
  View Property
</Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="property__caption">
                <h3>{property.title}</h3>
                <p>{property.location}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;