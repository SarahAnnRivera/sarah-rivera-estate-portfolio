

import "./About.css";
import Reveal from "./Reveal";
import Compass from "./Compass";

const skillGroups = [
  {
    title: "Property & Estate Management",
    skills: [
      "Residential Portfolio Operations",
      "Property Acquisitions",
      "Asset Preservation",
      "Property Upkeep",
      "Due Diligence",
    ],
  },
  {
    title: "Renovation & Development",
    skills: [
      "Capital Improvements",
      "Project Planning",
      "Construction Coordination",
      "Contract Administration",
      "Material Procurement",
    ],
  },
  {
    title: "Finance & Administration",
    skills: [
      "Budget Management",
      "Private Financing",
      "Lender Relations",
      "Construction Holdbacks",
      "Insurance & Risk Management",
    ],
  },
  {
    title: "Design & Presentation",
    skills: [
      "Interior Design",
      "Architectural Finishes",
      "Material Selection",
      "Historic Properties",
      "Residential Reconstruction",
    ],
  },
  {
    title: "Equestrian & Private Client Experience",
    skills: [
      "Equestrian Facility Operations",
      "Professional Horse Care",
      "Competition Preparation",
      "Private Client Relations",
      "Confidentiality & Discretion",
    ],
  },
  {
    title: "Technology & Digital Operations",
    skills: [
      "Custom Web Applications",
      "Digital Reporting",
      "Database Integration",
      "Workflow Development",
      "Microsoft Excel",
    ],
  },
];

function About() {
  return (
    <section className="about" id="about">
      <div className="section__divider">
        <span></span>
        <span className="section__divider-mark">
          <Compass />
        </span>
        <span></span>
      </div>

      <div className="about__content">
        <Reveal>
          <div className="about__intro">
  <p className="section__eyebrow">ABOUT</p>

  <h2>Exceptional properties deserve thoughtful stewardship.</h2>

  <p>
    With eight years of residential property development
    experience, I bring together financial oversight,
    renovation planning, and an appreciation for
    architectural character and thoughtful design.
    My background in professional equestrian environments
    and modern technology complements a practical,
    discreet, and detail-oriented approach to private
    property management.
  </p>
</div>
        </Reveal>
            </div>

      <div className="section__divider about__inner-divider">
        <span></span>
        <span className="section__divider-mark">
          <Compass />
        </span>
        <span></span>
      </div>

      <Reveal delay={250}>
        <div className="about__skills">
          <p className="section__eyebrow">AREAS OF EXPERTISE</p>

          <div className="skills__categories">
            {skillGroups.map((group) => (
              <div className="skills__category" key={group.title}>
                <h3 className="skills__category-title">
                  {group.title}
                </h3>

                <div className="skills__grid">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default About;
