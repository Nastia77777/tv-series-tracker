import {Link} from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav>
        <Link to="/">Search</Link>
        <Link to="/my-shows">My Shows</Link>
        <Link to="/schedule">Schedule</Link>
    </nav>
    );
};