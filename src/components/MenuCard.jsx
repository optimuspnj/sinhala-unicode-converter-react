import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShare } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

function MenuCard(props) {
  return (
    <Card>
        <Card.Body className="text-center">
            <Card.Title>
              <h2 className="card-text">{props.head}</h2>
						  <h3 className="card-text">{props.subhead}</h3>
            </Card.Title>
            <Card.Text>
						  <span className="card-text">{props.endes}</span><br/>
						  <span className="card-text">{props.sindes}</span>
            </Card.Text>
            <Button variant="success" as={Link} to={props.link}><FontAwesomeIcon icon={faShare} /> Open Converter</Button>
        </Card.Body>
    </Card>
  );
}

export default MenuCard;
