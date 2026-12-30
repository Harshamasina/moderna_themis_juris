import { founder } from '../content/founder';

const FounderProfile = ({ children }) => (
  <div className="founder-grid">
    <div className="founder-portrait">
      <div className="portrait-frame">
        <img
          src="https://maheshkandula.com/mahesh_pic.png"
          alt="Portrait of Mahesh Kandula"
          className="founder-photo"
          width="1024"
          height="943"
          loading="lazy"
        />
      </div>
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
