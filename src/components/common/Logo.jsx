import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link className="logo" to="/" aria-label="ABS Wholesale home">
      <img className="mark-img" src="/images/abs-logo-round.png" alt="ABS Wholesale" width="60" height="60" />
    </Link>
  );
}
