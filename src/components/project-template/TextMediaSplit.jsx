function TextMediaSplit({ children, media }) {
  return (
    <div className="overview-layout">
      <div className="overview-text">
        {children}
      </div>
      <div className="overview-media">
        {media}
      </div>
    </div>
  );
}

export default TextMediaSplit;
