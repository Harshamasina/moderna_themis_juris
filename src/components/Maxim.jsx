const Maxim = ({ latin, meaning }) => (
  <div className="section maxim">
    <div className="container" data-reveal>
      <p className="maxim-latin" lang="la">
        {latin}
      </p>
      <p className="maxim-meaning">{meaning}</p>
    </div>
  </div>
);

export default Maxim;
