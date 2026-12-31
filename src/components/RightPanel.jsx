import ProjectPage from "./ProjectPage";
import AboutPage from "./AboutPage";

import CapstoneProject from "./projects/CapstoneProject";
import RobotWristProject from "./projects/RobotWristProject";

import projects from "../data/projects";
import clubs from "../data/clubs";
import ProjectHeader from "./project-template/ProjectHeader";

const pageTitles = {
  about: "About",
  projects: "Project Archive",
  clubs: "Club Work Archive",
  gallery: "Gallery"
};

function RightPanel({
  currentView,
  selectedProject,
  setSelectedProject
}) {

  if (selectedProject) {

    if (selectedProject === "capstoneDesign") {
      return (
        <div className="right-panel">

          <CapstoneProject
            setSelectedProject={
              setSelectedProject
            }
          />

        </div>
      );
    }

    if (selectedProject === "robotWrist") {
      return (
        <div className="right-panel">
          <RobotWristProject />
        </div>
      );
    }

    const project =
      projects[selectedProject] ||
      clubs[selectedProject];

    return (

      <div className="right-panel with-page-header">

        <ProjectPage

          title={project.title}

          category={project.category}

          year={project.year}

          status={project.status}

          tileImage={project.tileImage}

          overview={project.overview}

          technical={project.technical}

          results={project.results}

          lessons={project.lessons}

          media={project.media || []}

          setSelectedProject={
            setSelectedProject
          }

        />

      </div>

    );
  }

  return (

    <div className="right-panel with-page-header">

      <ProjectHeader title={pageTitles[currentView]} />

      {currentView === "about" && (
        <AboutPage />
      )}

      {currentView === "projects" && (
        <>
          <p>
            Select a project from the
            project browser to view
            technical details, media,
            design decisions, results,
            and lessons learned.
          </p>

          <br />

          <p>
            The portfolio is organized
            into Robotics, Controls,
            and Design categories.
          </p>

        </>
      )}

      {currentView === "clubs" && (
        <>
          <p>
            Select a project from the
            club browser to explore
            work completed through
            UGRT and ESW.
          </p>

          <br />

          <p>
            These projects highlight
            multidisciplinary engineering,
            teamwork, design, automation,
            leadership, and technical
            development.
          </p>

        </>
      )}

      {currentView === "gallery" && (
        <>
          <p>
            This section will showcase
            project photos, CAD renders,
            robot demonstrations,
            prototypes, fabrication,
            testing, and development
            media.
          </p>

          <br />

          <p>
            Content will be organized
            by project and engineering
            discipline.
          </p>

        </>
      )}

    </div>

  );
}

export default RightPanel;