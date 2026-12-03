import ProjectPageTemplate from "../project-template/ProjectPageTemplate";
import ProjectSection from "../project-template/ProjectSection";
import TextMediaSplit from "../project-template/TextMediaSplit";
import MediaFrame from "../project-template/MediaFrame";
import MediaGrid from "../project-template/MediaGrid";
import FeatureLayout from "../project-template/FeatureLayout";
import ContributionGrid from "../project-template/ContributionGrid";
import ResourceGrid from "../project-template/ResourceGrid";

function CapstoneProject() {

  return (

    <ProjectPageTemplate
      title="Accessible Cabinet System"
      category="Design"
      status="Complete"
      year="2026"
      tileImage="/portfolio/media/capstone/hero.png"
    >

      <MediaFrame
        src="/portfolio/media/capstone/hero.png"
        alt="Accessible Cabinet System Hero"
        className="capstone-hero"
      />

      {/* OVERVIEW */}

      <ProjectSection title="Overview">

        <TextMediaSplit
          media={
            <MediaFrame
              src="/portfolio/media/capstone/deployment.gif"
              alt="Deployment Animation"
              className="overview-gif"
            />
          }
        >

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

        </TextMediaSplit>

      </ProjectSection>

      {/* CONTRIBUTIONS */}

      <ProjectSection title="My Contributions">

        <ContributionGrid
          contributions={[
            "Project Concept Development",
            "Design Iteration & Evaluation",
            "Motion Study Development",
            "MATLAB Analysis Tools",
            "Mechanism Analysis & Validation",
            "Prototype Development & Testing"
          ]}
        />

      </ProjectSection>

      {/* TECHNICAL DETAILS */}

<ProjectSection title="Technical Details">

  <FeatureLayout
    className="technical-feature-layout"
    leftClassName="technical-left"
    rightClassName="technical-right"
    left={
      <>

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

      <MediaFrame
        src="/portfolio/media/capstone/cad-1.1.png"
        alt="Motor Winch Assembly"
        className="technical-inline-image"
      />

    </>
    }
    right={
      <>

      <MediaFrame
        src="/portfolio/media/capstone/cad-1.2.png"
        alt="Motor Winch Exploded View"
        className="technical-side-image"
      />
      
    </>
    }
  />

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

<MediaGrid className="derivation-layout">

  <div className="derivation-block">

    <div className="derivation-image-frame">

      <MediaFrame
        src="/portfolio/media/capstone/derivation.png"
        alt="Derivation"
        className="tech-image"
      />

    </div>

  </div>

  <div className="derivation-block">

    <div className="derivation-image-frame">

      <MediaFrame
        src="/portfolio/media/capstone/matlab.png"
        alt="MATLAB"
        className="tech-image"
      />

    </div>

  </div>

</MediaGrid>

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

    <MediaFrame
      src="/portfolio/media/capstone/motion-study.png"
      alt="Motion Study"
      className="motion-study-image"
    />

  </div>

</ProjectSection>

      {/* DEVELOPMENT */}

      <ProjectSection title="Final Design Development">

        <p>
          The final prototype combined
          mechanical linkages, custom
          electronics, safety systems,
          CAD design, manufacturing
          analysis, and physical
          prototyping into a complete
          proof-of-concept system.
        </p>

<MediaGrid className="development-stack">

  <MediaFrame
    src="/portfolio/media/capstone/cad-2.png"
    alt="Final CAD Development"
    className="development-image"
  />

  <MediaFrame
    src="/portfolio/media/capstone/pcb.png"
    alt="PCB Design"
    className="development-image"
  />

</MediaGrid>

      </ProjectSection>


      {/* RESULTS */}

<ProjectSection title="Results">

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

  <MediaGrid className="results-gallery">

    <MediaFrame
      src="/portfolio/media/capstone/prototype-1.png"
      alt="Prototype Position 1"
      className="results-image"
    />

    <MediaFrame
      src="/portfolio/media/capstone/prototype-2.png"
      alt="Prototype Position 2"
      className="results-image"
    />

  </MediaGrid>

  <p>
    The project was completed within scope
    and below the original budget estimate.
    The final design also demonstrated a
    potential production cost below $500
    per unit, providing a more affordable
    alternative to many existing
    accessibility solutions.
  </p>

</ProjectSection>

      {/* RESOURCES */}

      <ProjectSection title="Resources">

        <ResourceGrid
          resources={[
            {
              title: "Project Poster",
              href: "/portfolio/media/capstone/poster.pdf",
              preview: "/portfolio/media/capstone/poster.png"
            },
            {
              title: "Final Report",
              href: "/portfolio/media/capstone/report.pdf",
              preview: "/portfolio/media/capstone/report.png"
            },
            {
              title: "Demonstration Video",
              href: "/portfolio/media/capstone/demo.mp4",
              preview: "/portfolio/media/capstone/deployment.gif"
            }
          ]}
        />

      </ProjectSection>

    </ProjectPageTemplate>

  );

}

export default CapstoneProject;
