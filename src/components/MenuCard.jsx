import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

function MenuCard(props) {
  return (
    <Link to={props.link} className="converter-card">
      <div className="card-top">
        <span className="card-icon" aria-hidden="true">
          <FontAwesomeIcon icon={props.icon} />
        </span>
        <span className="card-tag">{props.tag}</span>
      </div>
      <h2>{props.title}</h2>
      <p className="card-subtitle">{props.subtitle}</p>
      <p className="card-desc">{props.description}</p>
      <p className="card-desc-si" lang="si">
        {props.sinhala}
      </p>
      <span className="card-cta">
        Open converter <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
      </span>
    </Link>
  );
}

export default MenuCard;
