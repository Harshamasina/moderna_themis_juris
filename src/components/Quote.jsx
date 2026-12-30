import themis from '../assets/themis.png';

const Quote = ({ text, source, featured = false }) => (
  <div className={`section ${featured ? 'section-dark quote-featured' : 'quote-section'}`}>
    <div className="container">
      <figure className="quote-block" data-reveal>
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          <p>{text}</p>
        </blockquote>
        <figcaption>{source}</figcaption>
      </figure>
      {featured && <img className="quote-figure" src={themis} alt="" width="281" height="374" />}
    </div>
  </div>
);

export default Quote;
