import Title from './Title';

const SectionHeader = ({ eyebrow, title, children }) => (
  <header className="section-header" data-reveal>
    <div>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>
        <Title text={title} />
      </h2>
    </div>
    {children && <p>{children}</p>}
  </header>
);

export default SectionHeader;
