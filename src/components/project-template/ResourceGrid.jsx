function ResourceGrid({ resources = [] }) {
  return (
    <div className="resources-grid">
      {resources.map(({ id, title, href, preview, alt = title, pending = false }) => {
        // Incomplete resources should reserve space without creating dead links.
        if (pending || !href) {
          return (
            <div key={id ?? title} className="resource-card resource-card-pending">
              <div className="resource-preview resource-preview-pending">
                Coming soon
              </div>
              <div className="resource-title">{title}</div>
            </div>
          );
        }

        return (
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
            <div className="resource-title">{title}</div>
          </a>
        );
      })}
    </div>
  );
}

export default ResourceGrid;
