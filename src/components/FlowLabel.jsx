import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

function FlowLabel({ from, to, icon = faArrowRight, connector = 'to' }) {
  return (
    <span className="flow-label">
      <span>{from}</span>
      <FontAwesomeIcon icon={icon} className="flow-icon" aria-hidden="true" />
      <span className="visually-hidden"> {connector} </span>
      <span>{to}</span>
    </span>
  );
}

export default FlowLabel;
