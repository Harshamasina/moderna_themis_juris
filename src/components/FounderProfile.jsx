import portrait from '../assets/mahesh-kandula.webp';
import portraitSmall from '../assets/mahesh-kandula-640.webp';
import { founder } from '../content/founder';

const FounderProfile = ({ children }) => (
  <div className="founder-grid">
    <div className="founder-portrait">
      <img
        src={portrait}
        srcSet={`${portraitSmall} 640w, ${portrait} 1024w`}
        sizes="(min-width: 901px) 25rem, 22rem"
        alt="Portrait of Mahesh Kandula"
        className="founder-photo"
        width="1024"
        height="943"
        loading="lazy"
      />
      <div className="founder-meta">
        <p className="founder-name">Mahesh Kandula</p>
        <span>Founder</span>
      </div>
    </div>
    <div className="founder-copy">
      <p>{founder.body}</p>
      {children}
    </div>
  </div>
);

export default FounderProfile;
