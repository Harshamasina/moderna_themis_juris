const FeatureGrid = ({ items, numbered = false, heading = 'h3' }) => {
  const List = numbered ? 'ol' : 'ul';
  const Heading = heading;

  return (
    <List className={`feature-grid feature-grid-${items.length}`} data-reveal>
      {items.map(({ title, text }, index) => (
        <li key={title} className="card">
          {numbered && (
            <span className="card-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
          )}
          <Heading className="card-title">{title}</Heading>
          <p>{text}</p>
        </li>
      ))}
    </List>
  );
};

export default FeatureGrid;
