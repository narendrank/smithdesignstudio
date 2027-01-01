import { Link } from 'react-router-dom';

export function NotFoundPage() { return <div className="page-wrap not-found"><p className="eyebrow">404</p><h1 className="display-title">This thread has wandered.</h1><p className="lead-copy">The page you’re looking for is not part of the current collection.</p><Link to="/" className="button button-dark">Return home</Link></div>; }
export default NotFoundPage;
