function MediaFrame({
  src,
  alt,
  type = "image",
  className = "project-media-frame",
  fit,
  aspectRatio,
  height,
  controls = true,
  ...props
}) {
  const style = { objectFit: fit, aspectRatio, height };
  const sizing = Object.fromEntries(
    Object.entries(style).filter(([, value]) => value !== undefined)
  );
  const mediaProps = {
    ...props,
    src,
    className,
    ...(Object.keys(sizing).length ? { style: { ...props.style, ...sizing } } : {})
  };

  if (type === "video") {
    return <video {...mediaProps} controls={controls} aria-label={alt} />;
  }

  return <img {...mediaProps} alt={alt} />;
}

export default MediaFrame;
