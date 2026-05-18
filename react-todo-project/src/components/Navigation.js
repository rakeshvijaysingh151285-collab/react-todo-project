import { Link } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📝 Todo App
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Todos
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/stats" className="nav-link">
              Statistics
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
