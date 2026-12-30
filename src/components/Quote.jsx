const Quote = ({ text, source }) => (
  <figure className="quote-block">
    <blockquote>
      <p>“{text}”</p>
    </blockquote>
    <figcaption>— {source}</figcaption>
  </figure>
);

export default Quote;
