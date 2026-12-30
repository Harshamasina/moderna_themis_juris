const FeatureGrid = ({ items, numbered = false }) => {
  const List = numbered ? 'ol' : 'ul';

  return (
    <List className={`feature-grid feature-grid-${items.length}`}>
      {items.map(({ title, text }, index) => (
        <li key={title} className="glass-card card-top">
          {numbered && (
            <span className="chip" aria-hidden="true">
              {index + 1}
            </span>
          )}
          <h3 className="card-title">{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </List>
  );
};

export default FeatureGrid;
