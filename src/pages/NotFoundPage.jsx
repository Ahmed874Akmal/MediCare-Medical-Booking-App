
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="container not-found-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for does not exist.
      </p>

      <Link to="/" className="primary-button">
        Back to Home
      </Link>
    </main>
  );
}

export default NotFoundPage;
