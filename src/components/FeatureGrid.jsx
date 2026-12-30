const FeatureGrid = ({ items, numbered = false, heading = 'h3' }) => {
  const List = numbered ? 'ol' : 'ul';
  const Heading = heading;

  return (
    <List className={`feature-grid feature-grid-${items.length}`}>
      {items.map(({ title, meta, text }, index) => (
        <li key={title} className="glass-card card-top">
          {numbered && (
            <span className="chip" aria-hidden="true">
              {index + 1}
            </span>
          )}
          <Heading className="card-title">{title}</Heading>
          {meta && <span className="pill card-meta">{meta}</span>}
          <p>{text}</p>
        </li>
      ))}
    </List>
  );
};

export default FeatureGrid;
