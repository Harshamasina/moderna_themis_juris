import Title from './Title';

const SectionHeader = ({ title, accent, children }) => (
  <header className="section-header" data-reveal>
    <h2>
      <Title text={title} accent={accent} />
    </h2>
    {children && <p>{children}</p>}
  </header>
);

export default SectionHeader;
