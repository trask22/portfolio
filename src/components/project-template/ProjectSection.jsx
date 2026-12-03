function ProjectSection({ title, children }) {
  return (
    <section className="project-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default ProjectSection;
