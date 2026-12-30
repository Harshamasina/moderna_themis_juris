import Title from './Title';

// Titles longer than this take the full width, with the introduction beneath.
const LONG_TITLE = 50;

const layoutFor = (titleLength, children) => {
  if (!children) return '';
  return titleLength > LONG_TITLE ? 'page-header-long' : 'page-header-split';
};

const PageHeader = ({ title, accent = '', lede, children }) => (
  <header className={`page-header ${layoutFor(title.length + accent.length, children)}`}>
    <div>
      <h1>
        <Title text={title} accent={accent} />
      </h1>
      {lede && <p className="lede">{lede}</p>}
    </div>
    {children && <div className="page-intro">{children}</div>}
  </header>
);

export default PageHeader;
