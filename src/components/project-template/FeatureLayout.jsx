function FeatureLayout({
  left,
  right,
  columns,
  gap,
  className = "project-feature-layout",
  leftClassName = "project-feature-column",
  rightClassName = "project-feature-column"
}) {
  const style = {
    ...(columns !== undefined ? { gridTemplateColumns: columns } : {}),
    ...(gap !== undefined ? { gap } : {})
  };

  return (
    <div className={className} {...(Object.keys(style).length ? { style } : {})}>
      <div className={leftClassName}>{left}</div>
      <div className={rightClassName}>{right}</div>
    </div>
  );
}

export default FeatureLayout;
