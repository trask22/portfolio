import MediaGrid from "./MediaGrid";

function ProjectHero({ children, columns = 1, gap }) {
  return (
    <MediaGrid
      className="project-media-grid project-hero-grid"
      columns={columns}
      gap={gap}
    >
      {children}
    </MediaGrid>
  );
}

export default ProjectHero;
