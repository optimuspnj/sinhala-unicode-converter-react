import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import FlowLabel from './components/FlowLabel';

const quickLinks = [
  { path: '/ucsc', from: 'Singlish', to: 'Unicode (UCSC)' },
  { path: '/helakuru', from: 'Singlish', to: 'Unicode (Helakuru)' },
  { path: '/toabhaya', from: 'Unicode', to: 'FMAbhaya' },
  { path: '/tounicode', from: 'FMAbhaya', to: 'Unicode' },
];

function ErrorPage() {
  return (
    <div className="page-container error-page">
      <p className="error-code" aria-hidden="true">
        404
      </p>
      <h1>Page not found</h1>
      <p>
        The page you are looking for does not exist or may have moved. Try one
        of the converters below.
      </p>
      <div className="error-actions">
        <Link to="/" className="btn-app btn-app-primary">
          <FontAwesomeIcon icon={faHouse} aria-hidden="true" /> Back to home
        </Link>
      </div>
      <div className="quick-links" aria-label="Available converters">
        {quickLinks.map((link) => (
          <Link key={link.path} to={link.path} className="quick-link">
            <FlowLabel from={link.from} to={link.to} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ErrorPage;
