import { sectors } from '../content/sectors';

const SectorsSection = () => (
  <section id="sectors" tabIndex={-1} className="section">
    <div className="section-heading">
      <div className="eyebrow">Sectors</div>
      <h2>Sectors We Serve</h2>
      <p className="section-subtitle">{sectors.intro}</p>
    </div>
    <ul className="feature-grid sector-grid">
      {sectors.items.map((item) => (
        <li key={item} className="glass-card">
          {item}
        </li>
      ))}
    </ul>
  </section>
);

export default SectorsSection;
