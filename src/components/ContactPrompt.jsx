import { CONTACT_EMAIL } from '../content/site';

const ContactPrompt = () => (
  <section className="section glass-panel contact-prompt">
    <h2>Ready for decisive legal guidance?</h2>
    <p className="section-subtitle">
      Share your matter and we will respond with a focused plan and timelines.
    </p>
    <a className="primary-cta" href={`mailto:${CONTACT_EMAIL}`}>
      {CONTACT_EMAIL}
    </a>
  </section>
);

export default ContactPrompt;
