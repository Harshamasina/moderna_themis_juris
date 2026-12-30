const PageHeader = ({ eyebrow, title, children }) => (
  <header className="section-heading page-header">
    <div className="eyebrow">{eyebrow}</div>
    <h1>{title}</h1>
    {children && <p className="section-subtitle">{children}</p>}
  </header>
);

export default PageHeader;
