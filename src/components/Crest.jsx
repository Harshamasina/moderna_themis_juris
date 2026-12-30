import crest from '../assets/logo_fav.png';
import lockup from '../assets/logo.png';

// The logo is drawn as a mask so it takes the theme's blues, or white on dark bands.
const Crest = ({ full = false, className = '', label }) => (
  <span
    className={`crest ${full ? 'crest-full' : ''} ${className}`}
    style={{ '--crest': `url("${full ? lockup : crest}")` }}
    {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
  />
);

export default Crest;
