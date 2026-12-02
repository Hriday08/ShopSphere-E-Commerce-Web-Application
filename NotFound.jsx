import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container page">
      <div className="empty-results">
        <h1>Page not found</h1>
        <p className="muted">The page you are looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
