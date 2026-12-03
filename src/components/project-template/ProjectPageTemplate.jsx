import ProjectHeader from "./ProjectHeader";

function ProjectPageTemplate({
  title,
  category,
  status,
  year,
  tileImage,
  children
}) {

  return (

    <div className="project-page">

      <ProjectHeader
        title={title}
        category={category}
        status={status}
        year={year}
        tileImage={tileImage}
      />

      {children}

    </div>

  );

}

export default ProjectPageTemplate;