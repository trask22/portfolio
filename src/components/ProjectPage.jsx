import ProjectPageTemplate from "./project-template/ProjectPageTemplate";

function ProjectPage({

  title,
  category,
  year,
  status,
  tileImage,

  overview,
  technical,
  results,
  lessons,

  media = [],

  setSelectedProject

}) {

  return (

    <ProjectPageTemplate
      title={title}
      category={category}
      year={year}
      status={status}
      tileImage={tileImage}
    >

      <button
        className="back-button"
        onClick={() =>
          setSelectedProject(null)
        }
      >
        ← Back
      </button>

      <div className="hero-placeholder">

        Hero Image

      </div>

      <section className="project-section">

        <h2>Overview</h2>

        <p>{overview}</p>

      </section>

      <section className="project-section">

        <h2>Technical Details</h2>

        <p>{technical}</p>

      </section>

      <section className="project-section">

        <h2>Media</h2>

        <div className="media-grid">

          {media.length > 0 ? (

            media.map((item, index) => {

              switch (item.type) {

                case "image":
                case "gif":
                  return (
                    <img
                      key={index}
                      src={item.src}
                      alt={item.caption || ""}
                      className="media-item"
                    />
                  );

                case "video":
                  return (
                    <video
                      key={index}
                      controls
                      className="media-item"
                    >
                      <source
                        src={item.src}
                        type="video/mp4"
                      />
                    </video>
                  );

                case "pdf":
                  return (
                    <iframe
                      key={index}
                      src={item.src}
                      title={`pdf-${index}`}
                      className="pdf-viewer"
                    />
                  );

                default:
                  return null;

              }

            })

          ) : (

            <div className="placeholder-box">

              No media uploaded yet.

            </div>

          )}

        </div>

      </section>

      <section className="project-section">

        <h2>Results</h2>

        <p>{results}</p>

      </section>

      <section className="project-section">

        <h2>Lessons Learned</h2>

        <p>{lessons}</p>

      </section>

    </ProjectPageTemplate>

  );

}

export default ProjectPage;