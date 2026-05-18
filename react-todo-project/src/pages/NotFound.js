import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <div className="container not-found-container">
      <div className="not-found-content">
        <h1>🔍 Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-home">
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
