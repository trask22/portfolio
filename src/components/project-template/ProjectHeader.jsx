function ProjectHeader({
  title,
  category,
  status,
  year,
  tileImage
}) {
  const hasMetadata = category || status || year;

  return (
    <div className="case-study-header">

      <div className="case-study-info">

        <h1>{title}</h1>

        {hasMetadata && (
          <div className="case-study-meta">

            <span>
              <strong>Category:</strong> {category}
            </span>

            <span>|</span>

            <span>
              <strong>Status:</strong> {status}
            </span>

            <span>|</span>

            <span>
              <strong>Year:</strong> {year}
            </span>

          </div>
        )}

      </div>

      {tileImage && (
        <img
          src={tileImage}
          alt="Project Tile"
          className="case-study-tile"
        />
      )}

    </div>
  );
}

export default ProjectHeader;