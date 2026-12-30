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
    </div>
  </div>
);

export default Quote;
