import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-mark"><span /></span>
        <p className="not-found-kicker">A LITTLE OUT OF ORDER</p>
        <h1>404</h1>
        <p className="not-found-copy">This page isn't in the sequence. Let's get you back to the lab.</p>
        <Link to="/" className="not-found-link">Back to the workspace <span aria-hidden="true">&rarr;</span></Link>
      </div>
    </main>
  );
};

export default NotFound;
