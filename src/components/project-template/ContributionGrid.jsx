function ContributionGrid({ contributions = [] }) {
  return (
    <div className="contributions-grid">
      {contributions.map((contribution) => (
        <div key={contribution} className="contribution-card">
          {contribution}
        </div>
      ))}
    </div>
  );
}

export default ContributionGrid;
