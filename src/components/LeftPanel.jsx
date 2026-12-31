function LeftPanel({
  menuOpen,
  setMenuOpen,

  currentView,
  setCurrentView,

  setSelectedProject,

  activeDirectory,
  setActiveDirectory,

  setSelectedCategory,
  setSelectedClubCategory,
  
  closeMenu
}) {

  const navigateTo = (view) => {
    closeMenu(() => {
      setSelectedProject(null);
      setActiveDirectory(null);
      setSelectedCategory(null);
      setSelectedClubCategory(null);
      setCurrentView(view);
    });
  };

  const closeNavigation = () => {
    closeMenu(() => {
      setActiveDirectory(null);
      setSelectedCategory(null);
      setSelectedClubCategory(null);
    });
  };

  return (
    <>

      {!menuOpen && (

        <div
          className="identity-card"
          inert={menuOpen}
        >

          <div
            className="identity-top"
          >

            <div
              className="identity-info"
            >

              <h1>
                Aidan Trask
              </h1>

              <p>
                Mechanical Eng. Student
              </p>

              <p>
                University of Guelph
              </p>

            </div>

            <div
              className="identity-divider"
            />

            <div
              className="identity-disciplines"
            >

              <span>
                Robotics
              </span>

              <span>
                Controls
              </span>

              <span>
                Design
              </span>

            </div>

          </div>

         <button
            className="projects-menu-button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Menu</span>
          </button>

        </div>

      )}

      {menuOpen && (

        <div
          className="navigation-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeNavigation();
            }
          }}
        >

          <div className="overlay-panel">
            <button
              className="menu-close-button"
              aria-label="Close navigation menu"
              onClick={closeNavigation}
            >
              ×
            </button>

            <div className="overlay-header">

              <div className="overlay-headshot">

                Headshot

              </div>

              <div className="overlay-info">

                <h1>
                  Aidan Trask
                </h1>

                <p>
                  Mechanical Engineering Student
                </p>

                <p>
                  University of Guelph
                </p>

              </div>

            </div>

            <div className="overlay-nav">

              <button
                onClick={() =>
                  navigateTo("about")
                }
              >
                About / Hero
              </button>

              <button
                onClick={() => {

                  setActiveDirectory(
                    "projects"
                  );

                  setSelectedCategory(
                    "Robotics"
                  );

                }}
              >
                Projects →
              </button>

              <button
                aria-pressed={activeDirectory === "clubs"}
                onClick={() => {
                  setActiveDirectory("clubs");
                  setSelectedClubCategory("UGRT");
                }}
              >
                UoG Club Work →
              </button>

              <button
                onClick={() =>
                  navigateTo("gallery")
                }
              >
                Gallery
              </button>

            </div>

            <div className="overlay-links">

              <a href="#">
                Resume
              </a>

              <a href="#">
                LinkedIn
              </a>

              <a href="#">
                GitHub
              </a>

              <a href="#">
                GrabCAD
              </a>

            </div>

          </div>

        </div>

      )}

    </>
  );

}

export default LeftPanel;