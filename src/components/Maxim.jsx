const Maxim = ({ latin, meaning }) => (
  <div className="quote-block">
    <p className="maxim-latin" lang="la">
      {latin}
    </p>
    <p className="maxim-meaning">{meaning}</p>
  </div>
);

export default Maxim;
