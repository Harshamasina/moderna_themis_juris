import { splitItem } from '../content/splitItem';

// Hairline-ruled rows. Items are plain lines or { title, place, meta, text }.
const Ledger = ({ items, numbered = false, compact = false, heading = 'p' }) => {
  const List = numbered ? 'ol' : 'ul';
  const Heading = heading;

  return (
    <List
      className={`ledger ${numbered ? 'ledger-numbered' : ''} ${compact ? 'ledger-compact' : ''}`}
      data-reveal
    >
      {items.map((item, index) => {
        const { title, place, meta, text } = typeof item === 'string' ? splitItem(item) : item;
        return (
          <li key={title}>
            {numbered && (
              <span className="ledger-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            )}
            <Heading className="ledger-title">{title}</Heading>
            {place && <p className="ledger-place">{place}</p>}
            {meta && <p className="ledger-meta">{meta}</p>}
            {text && <p className="ledger-text">{text}</p>}
          </li>
        );
      })}
    </List>
  );
};

export default Ledger;
