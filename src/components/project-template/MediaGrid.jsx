function MediaGrid({
  children,
  columns,
  gap,
  className = "project-media-grid"
}) {
  const template = typeof columns === "number"
    ? `repeat(${columns}, minmax(0, 1fr))`
    : columns;

  const style = {
    ...(template !== undefined ? { gridTemplateColumns: template } : {}),
    ...(gap !== undefined ? { gap } : {})
  };

  return (
    <div className={className} {...(Object.keys(style).length ? { style } : {})}>
      {children}
    </div>
  );
}

export default MediaGrid;
