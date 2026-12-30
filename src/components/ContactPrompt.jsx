import { FiMail } from 'react-icons/fi';
import { CONTACT_EMAIL } from '../content/site';

const ContactPrompt = () => (
  <section className="section section-dark contact-prompt">
    <div className="container">
      <h2>Ready for decisive legal guidance?</h2>
      <div>
        <p>Share your matter and we will respond with a focused plan and timelines.</p>
        <a className="primary-cta" href={`mailto:${CONTACT_EMAIL}`}>
          <FiMail aria-hidden="true" />
          {CONTACT_EMAIL}
        </a>
      </div>
    </div>
  </section>
);

export default ContactPrompt;
