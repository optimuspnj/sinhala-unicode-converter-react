import Alert from 'react-bootstrap/Alert';
import React, { useState } from "react";

function AlertDissmiss() {
    const [show, setShow] = useState(true);

    if (show) {
      return (
        <Alert variant="danger" onClose={() => setShow(false)} dismissible>
          <Alert.Heading>Hi there! We completely re-wrote this app using React.js!</Alert.Heading>
          <p>
            Addition to that, we bumped Bootstrap version to its latest version.
            Send us your valuble comments via <Alert.Link href="mailto:34571352+optimuspnj@users.noreply.github.com">34571352+optimuspnj@users.noreply.github.com</Alert.Link>.
          </p>
        </Alert>
      );
    }
    return null;
}

export default AlertDissmiss;
