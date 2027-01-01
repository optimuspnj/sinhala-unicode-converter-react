import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheck,
  faCopy,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';

function CopyButton({ copied, failed, disabled, onClick }) {
  let label = 'Copy';
  let icon = faCopy;
  if (copied) {
    label = 'Copied!';
    icon = faCheck;
  } else if (failed) {
    label = 'Press Ctrl/Cmd+C';
    icon = faTriangleExclamation;
  }

  return (
    <button
      type="button"
      className={`btn-app btn-app-primary${copied ? ' is-copied' : ''}${
        failed ? ' is-failed' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
      title={
        failed
          ? 'Copying is blocked in this browser. The output is selected — press Ctrl/Cmd+C to copy.'
          : undefined
      }
    >
      <FontAwesomeIcon icon={icon} aria-hidden="true" />
      <span aria-live="polite">{label}</span>
    </button>
  );
}

export default CopyButton;
