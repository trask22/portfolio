function CapstoneProject({
  setSelectedProject
}) {

  return (

    <div className="project-page">

      <div className="case-study-header">

        <div className="case-study-info">

          <h1>
            Accessible Cabinet System
          </h1>

          <div className="case-study-meta">

            <span>
              <strong>Category:</strong> Design
            </span>

            <span>|</span>

            <span>
              <strong>Status:</strong> Complete
            </span>

            <span>|</span>

            <span>
              <strong>Year:</strong> 2026
            </span>

          </div>

        </div>

        <img
          src="/portfolio/media/capstone/hero.png"
          alt="Project Tile"
          className="case-study-tile"
        />

      </div>

      <img
        src="/portfolio/media/capstone/hero.png"
        alt="Accessible Cabinet System Hero"
        className="capstone-hero"
      />

      {/* OVERVIEW */}

      <section className="project-section">

        <h2>Overview</h2>

        <div className="overview-layout">

          <div className="overview-text">

            <p>
              The Accessible Cabinet System was my
              fourth-year capstone design project
              focused on improving accessibility
              for individuals with mobility
              limitations. Existing cabinet
              lowering solutions are often
              expensive, difficult to retrofit,
              and inaccessible to many users.
            </p>

            <br />

            <p>
              Our team developed a cabinet
              insert that lowers stored contents
              from standard upper cabinets to
              countertop height using a custom
              linkage mechanism, winch system,
              and electronic control architecture.
              The design progressed through
              multiple iterations before
              culminating in a proof-of-concept
              prototype that demonstrated the
              desired motion while remaining
              compatible with common cabinet
              dimensions and affordability
              requirements.
            </p>

          </div>

          <div className="overview-media">

            <img
              src="/portfolio/media/capstone/deployment.gif"
              alt="Deployment Animation"
              className="overview-gif"
            />

          </div>

        </div>

      </section>

      {/* CONTRIBUTIONS */}

      <section className="project-section">

        <h2>My Contributions</h2>

        <div className="contributions-grid">

          <div className="contribution-card">
            Project Concept Development
          </div>

          <div className="contribution-card">
            Design Iteration & Evaluation
          </div>

          <div className="contribution-card">
            Motion Study Development
          </div>

          <div className="contribution-card">
            MATLAB Analysis Tools
          </div>

          <div className="contribution-card">
            Mechanism Analysis & Validation
          </div>

          <div className="contribution-card">
            Prototype Development & Testing
          </div>

        </div>

      </section>

      {/* TECHNICAL DETAILS */}

<section className="project-section">

  <h2>Technical Details</h2>

  <div className="technical-feature-layout">

    <div className="technical-left">

      <p>
        The final design uses a pair of
        synchronized linkage assemblies
        to move two shelves from a stored
        position inside the cabinet to an
        accessible position above the
        countertop. Shelf rotation is
        controlled through a cam-assisted
        linkage system while deployment is
        driven by a custom dual-output
        motorized winch.
      </p>

      <img
        src="/portfolio/media/capstone/cad-1.1.png"
        alt="Motor Winch Assembly"
        className="technical-inline-image"
      />

    </div>

    <div className="technical-right">

      <img
        src="/portfolio/media/capstone/cad-1.2.png"
        alt="Motor Winch Exploded View"
        className="technical-side-image"
      />
      
    </div>

  </div>

  <p>
    To support design decisions, I
    developed a MATLAB-based kinematic
    modeling framework capable of
    evaluating multiple mechanism
    configurations using a common
    analytical approach. The model
    provided a consistent method of
    evaluating candidate mechanisms,
    validating motion paths, and
    supporting design decisions as
    the concept evolved from initial
    brainstorming through final
    prototyping.
  </p>

<div className="derivation-layout">

  <div className="derivation-block">

    <div className="derivation-image-frame">

      <img
        src="/portfolio/media/capstone/derivation.png"
        alt="Derivation"
        className="tech-image"
      />

    </div>

  </div>

  <div className="derivation-block">

    <div className="derivation-image-frame">

      <img
        src="/portfolio/media/capstone/matlab.png"
        alt="MATLAB"
        className="tech-image"
      />

    </div>

  </div>

</div>

  <p>
    The motion study generated
    position, velocity, and
    acceleration profiles for key
    points within the mechanism and
    allowed design iterations to be
    compared objectively before
    physical prototypes were
    manufactured.
  </p>

  <div className="motion-study-block">

    <img
      src="/portfolio/media/capstone/motion-study.png"
      alt="Motion Study"
      className="motion-study-image"
    />

  </div>

</section>

      {/* DEVELOPMENT */}

      <section className="project-section">

        <h2>Final Design Development</h2>

        <p>
          The final prototype combined
          mechanical linkages, custom
          electronics, safety systems,
          CAD design, manufacturing
          analysis, and physical
          prototyping into a complete
          proof-of-concept system.
        </p>

<div className="development-stack">

  <img
    src="/portfolio/media/capstone/cad-2.png"
    alt="Final CAD Development"
    className="development-image"
  />

  <img
    src="/portfolio/media/capstone/pcb.png"
    alt="PCB Design"
    className="development-image"
  />

</div>

      </section>


      {/* RESULTS */}

<section className="project-section">

  <h2>Results</h2>

  <p>
    The project successfully progressed
    from concept generation through
    analysis, prototyping, and final
    demonstration. The final prototype
    achieved the required deployment path,
    lowered the shelves to an accessible
    height, and remained compatible with
    standard cabinet dimensions.
  </p>

  <br />

  <p>
    The final proof-of-concept successfully
    demonstrated the complete deployment
    sequence and validated the core
    mechanical architecture selected
    through the design process.
  </p>

  <div className="results-gallery">

    <img
      src="/portfolio/media/capstone/prototype-1.png"
      alt="Prototype Position 1"
      className="results-image"
    />

    <img
      src="/portfolio/media/capstone/prototype-2.png"
      alt="Prototype Position 2"
      className="results-image"
    />

  </div>

  <p>
    The project was completed within scope
    and below the original budget estimate.
    The final design also demonstrated a
    potential production cost below $500
    per unit, providing a more affordable
    alternative to many existing
    accessibility solutions.
  </p>

</section>

      {/* RESOURCES */}

      <section className="project-section">

        <h2>Resources</h2>

        <div className="resources-grid">

          <a
            href="/portfolio/media/capstone/poster.pdf"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >

            <img
              src="/portfolio/media/capstone/poster.png"
              alt="Project Poster"
              className="resource-preview"
            />

            <div className="resource-title">
              Project Poster
            </div>

          </a>

          <a
            href="/portfolio/media/capstone/report.pdf"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >

            <img
              src="/portfolio/media/capstone/report.png"
              alt="Final Report"
              className="resource-preview"
            />

            <div className="resource-title">
              Final Report
            </div>

          </a>

          <a
            href="/portfolio/media/capstone/demo.mp4"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >

            <img
              src="/portfolio/media/capstone/deployment.gif"
              alt="Demonstration Video"
              className="resource-preview"
            />

            <div className="resource-title">
              Demonstration Video
            </div>

          </a>

        </div>

      </section>

    </div>

  );

}

export default CapstoneProject;