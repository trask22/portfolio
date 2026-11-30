function ProjectPage({

  title,
  category,
  year,
  status,

  overview,
  technical,
  results,
  lessons,

  media = [],

  setSelectedProject

}) {

  return (

    <div className="project-page">

      <button
        className="back-button"
        onClick={() =>
          setSelectedProject(null)
        }
      >
        ← Back
      </button>

      <div className="project-header">

        <h1>{title}</h1>

        <div className="project-meta">

          <span>{category}</span>

          <span>•</span>

          <span>{year}</span>

          <span>•</span>

          <span>{status}</span>

        </div>

      </div>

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

    </div>

  );

}

export default ProjectPage;