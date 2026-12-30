import SEO from '../components/SEO';
import { contact } from '../content/contact';
import { CONTACT_EMAIL } from '../content/site';

const ContactPage = () => (
  <>
    <SEO title="Contact" description="Contact Moderna Themis Juris, Hyderabad, Telangana, India." />
    <section className="section contact glass-panel">
      <div className="contact-left">
        <div className="eyebrow">Contact</div>
        <h1>{contact.title}</h1>
        <p className="section-subtitle">{contact.intro}</p>
        <dl className="contact-details">
          <div>
            <dt>Email</dt>
            <dd>
              <a className="primary-cta" href={`mailto:${CONTACT_EMAIL}`}>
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
      <div className="glass-card list-card">
        <h2>What to include when you write</h2>
        <ul className="card-list">
          {contact.include.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default ContactPage;
