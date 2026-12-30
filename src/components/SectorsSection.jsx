import {
  LuBuilding2,
  LuCpu,
  LuGraduationCap,
  LuHospital,
  LuLandmark,
  LuPill,
  LuRocket,
  LuStethoscope,
  LuUsers,
  LuUtensils,
} from 'react-icons/lu';
import { sectors } from '../content/sectors';
import { splitItem } from '../content/splitItem';
import SectionHeader from './SectionHeader';

// In the order of sectors.items.
const icons = [
  LuPill,
  LuHospital,
  LuStethoscope,
  LuUtensils,
  LuCpu,
  LuBuilding2,
  LuLandmark,
  LuRocket,
  LuUsers,
  LuGraduationCap,
];

const SectorsSection = () => (
  <section id="sectors" tabIndex={-1} className="section">
    <div className="container">
      <SectionHeader eyebrow="Sectors" title="Sectors We Serve">
        {sectors.intro}
      </SectionHeader>
      <ul className="sector-list" data-reveal>
        {sectors.items.map((item, index) => {
          const { title, text } = splitItem(item);
          const Icon = icons[index];
          return (
            <li key={title}>
              <span className="sector-icon" aria-hidden="true">
                <Icon />
              </span>
              <div>
                <p className="ledger-title">{title}</p>
                {text && <p className="ledger-text">{text}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default SectorsSection;
