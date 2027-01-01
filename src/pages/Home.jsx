import { useState } from "react";

import LeftPanel from "../components/LeftPanel";
import RightPanel from "../components/RightPanel";
import ProjectDirectory from "../components/ProjectDirectory";
import ClubDirectory from "../components/ClubDirectory";
import ProjectTiles from "../components/ProjectTiles";
import ClubTiles from "../components/ClubTiles";

function Home() {
  const [menuOpen, setMenuOpen] =
    useState(false);
  
  const [menuClosing, setMenuClosing] = useState(false);

  const [currentView, setCurrentView] =
    useState("about");

  const [selectedProject, setSelectedProject] =
    useState(null);

  const [activeDirectory, setActiveDirectory] =
    useState(null);

  const [selectedCategory, setSelectedCategory] =
    useState(null);

  const [
    selectedClubCategory,
    setSelectedClubCategory
  ] = useState(null);

  const closeMenu = (onClosed) => {
  if (menuClosing) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finishClosing = () => {
    setMenuOpen(false);
    setMenuClosing(false);
    onClosed();
  };

  if (reduceMotion) {
    finishClosing();
    return;
  }

  setMenuClosing(true);

  setTimeout(finishClosing, 220);
};

const openProject = (project) => {
  closeMenu(() => {
    setSelectedProject(project);
    setActiveDirectory(null);
    setSelectedCategory(null);
    setSelectedClubCategory(null);
  });
};

  return (
    <div className="app-container">

      <LeftPanel
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}

        currentView={currentView}
        setCurrentView={setCurrentView}

        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}

        activeDirectory={activeDirectory}
        setActiveDirectory={setActiveDirectory}

        setSelectedCategory={
          setSelectedCategory
        }

        setSelectedClubCategory={
          setSelectedClubCategory
        }
        
        closeMenu={closeMenu}
      />

      {/* PROJECT DIRECTORY */}

      {menuOpen &&
        activeDirectory === "projects" && (

        <ProjectDirectory
          setSelectedCategory={
            setSelectedCategory
          }

          setSelectedProject={openProject}
        />

      )}

      {/* PROJECT TILES */}

      {menuOpen &&
        activeDirectory === "projects" && (

        <ProjectTiles
          setSelectedProject={openProject}

          setActiveDirectory={
            setActiveDirectory
          }
        />

      )}

      {/* CLUB DIRECTORY */}

      {menuOpen &&
        activeDirectory === "clubs" && (

        <ClubDirectory
          setSelectedClubCategory={
            setSelectedClubCategory
          }

          setSelectedProject={openProject}
        />

      )}

      {/* CLUB TILES */}

      {menuOpen &&
        activeDirectory === "clubs" && (

        <ClubTiles
          setSelectedProject={openProject}

          setActiveDirectory={
            setActiveDirectory
          }
        />

      )}

      <RightPanel
        currentView={currentView}
        selectedProject={
          selectedProject
        }
        setSelectedProject={
          setSelectedProject
        }
      />

    </div>
  );
}

export default Home;