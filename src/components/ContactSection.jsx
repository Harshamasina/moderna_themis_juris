import { FiMail } from 'react-icons/fi';
import { contact } from '../content/contact';
import { CONTACT_EMAIL } from '../content/site';
import Ledger from './Ledger';

const ContactSection = () => (
  <section id="contact" tabIndex={-1} className="section section-dark contact">
    <div className="container contact-grid">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>{contact.title}</h2>
        <p className="contact-intro">{contact.intro}</p>
        <dl className="contact-details">
          <div>
            <dt>Email</dt>
            <dd>
              <a className="primary-cta" href={`mailto:${CONTACT_EMAIL}`}>
                <FiMail aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div>
            <dt>Office</dt>
            <dd>{contact.office}</dd>
          </div>
        </dl>
      </div>
      <div className="contact-card">
        <h3>What to include when you write</h3>
        <Ledger items={contact.include} numbered compact />
      </div>
    </div>
  </section>
);

export default ContactSection;
