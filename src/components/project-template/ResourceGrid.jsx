function ResourceGrid({ resources = [] }) {
  return (
    <div className="resources-grid">
      {resources.map(({ title, href, preview, alt = title }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="resource-card"
        >
          <img
            src={preview}
            alt={alt}
            className="resource-preview"
          />

          <div className="resource-title">
            {title}
          </div>
        </a>
      ))}
    </div>
  );
}

export default ResourceGrid;
