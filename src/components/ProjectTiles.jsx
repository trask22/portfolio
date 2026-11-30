import projects from "../data/projects";

function ProjectTiles({
  setSelectedProject,
  setActiveDirectory
}) {

  const roboticsProjects =
    Object.entries(projects).filter(
      ([, project]) =>
        project.category === "Robotics"
    );

  const controlsProjects =
    Object.entries(projects).filter(
      ([, project]) =>
        project.category === "Controls"
    );

  const designProjects =
    Object.entries(projects).filter(
      ([, project]) =>
        project.category === "Design"
    );

  const openProject = (id) => {
    setSelectedProject(id);
    setActiveDirectory(null);
  };

  const renderTiles = (projectList) =>
    projectList.map(
      ([id, project]) => (

        <button
          key={id}
          className="project-tile"
          onClick={() =>
            openProject(id)
          }
        >

          <img
            src={project.tileImage}
            alt={project.title}
            className="tile-image"
          />

          <div className="tile-title">
            {project.title}
          </div>

        </button>

      )
    );

  return (

    <div className="tiles-panel">

      <h2 id="robotics-section">
        Robotics
      </h2>

      <div className="tile-grid">
        {renderTiles(
          roboticsProjects
        )}
      </div>

      <h2
        id="controls-section"
        style={{
          marginTop: "2rem"
        }}
      >
        Controls
      </h2>

      <div className="tile-grid">
        {renderTiles(
          controlsProjects
        )}
      </div>

      <h2
        id="design-section"
        style={{
          marginTop: "2rem"
        }}
      >
        Design
      </h2>

      <div className="tile-grid">
        {renderTiles(
          designProjects
        )}
      </div>

    </div>

  );
}

export default ProjectTiles;