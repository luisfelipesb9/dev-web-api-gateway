import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        Edu<span>MS</span>
      </NavLink>
      <ul className="navbar-links">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/schools"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Escolas
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/students"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Estudantes
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
