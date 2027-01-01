import React, { useState } from "react";
import Modal from 'react-bootstrap/Modal';
import './SchemeColors.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faScroll } from '@fortawesome/free-solid-svg-icons';
import FlowLabel from './FlowLabel';

function UcscScheme() {

    const [lgShow, setLgShow] = useState(false);

  return (
    <>
      <button
        type="button"
        className="btn-app btn-app-soft btn-app-sm"
        onClick={() => setLgShow(true)}
      >
        <FontAwesomeIcon icon={faScroll} aria-hidden="true" /> Show scheme
      </button>
      <Modal
        size="xl"
        scrollable
        centered
        show={lgShow}
        onHide={() => setLgShow(false)}
        aria-labelledby="ucsc-scheme-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title id="ucsc-scheme-modal">
            UCSC Translation Scheme
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="scheme-modal-body">
          <p className="scheme-modal-help">
            Quick reference for <FlowLabel from="Singlish" to="Unicode" /> mappings. Scroll sideways on smaller screens.
          </p>
          <div className="table-responsive scheme-table-wrap">
          <table className="table scheme-table">
  <tbody>
    <tr>
      <td>
        <table>
          <tbody>
            <tr>
              <td colSpan={8} className="title">Vowel Sounds</td>
            </tr>
            <tr>
              <td colSpan={3} className="title2">Short</td>
              <td colSpan={5} className="title2">Long</td>
            </tr>
            <tr className="row1">
              <td className="sinhala">අ</td>
              <td className="english">a</td>
              <td />
              <td className="sinhala">ආ</td>
              <td className="english">aa</td>
              <td className="english">a)</td>
              <td />
              <td />
            </tr>
            <tr className="row2">
              <td className="sinhala">ඇ</td>
              <td className="english">A</td>
              <td className="english">\a</td>
              <td className="sinhala">ඈ</td>
              <td className="english">Aa</td>
              <td className="english">A)</td>
              <td className="english">ae</td>
              <td />
            </tr>
            <tr className="row1">
              <td className="sinhala">ඉ</td>
              <td className="english">i</td>
              <td />
              <td className="sinhala">ඊ</td>
              <td className="english">ii</td>
              <td className="english">i)</td>
              <td className="english">ie</td>
              <td className="english">ee</td>
            </tr>
            <tr className="row2">
              <td className="sinhala">එ</td>
              <td className="english">e</td>
              <td />
              <td className="sinhala">ඒ</td>
              <td className="english">ea</td>
              <td className="english">e)</td>
              <td className="english">ei</td>
              <td />
            </tr>
            <tr className="row1">
              <td className="sinhala">ඔ</td>
              <td className="english">o</td>
              <td />
              <td className="sinhala">ඕ</td>
              <td className="english">oe</td>
              <td className="english">o)</td>
              <td />
              <td />
            </tr>
            <tr className="row2">
              <td className="sinhala">උ</td>
              <td className="english">u</td>
              <td />
              <td className="sinhala">ඌ</td>
              <td className="english">uu</td>
              <td className="english">u)</td>
              <td className="english">oo</td>
              <td />
            </tr>
            <tr className="row1">
              <td />
              <td />
              <td />
              <td className="sinhala">ඖ</td>
              <td className="english">au</td>
              <td />
              <td />
              <td />
            </tr>
          </tbody>
        </table>
      </td>
      <td>
        <table>
          <tbody>
            <tr>
              <td colSpan={4} className="title">Auxiliaries</td>
            </tr>
            <tr>
              <td colSpan={4} className="title2">Special Auxiliaries</td>
            </tr>
            <tr className="row3">
              <td className="sinhala">ර්</td>
              <td className="sinhala">මර්‍</td>
              <td className="english">\r</td>
              <td className="english">R</td>
            </tr>
            <tr className="row4">
              <td className="sinhala">්‍ය</td>
              <td className="sinhala">ධ්‍ය‍</td>
              <td className="english">Y</td>
              <td className="english">\y</td>
            </tr>
            <tr>
              <td colSpan={4} className="title2">Vowel Sound Auxiliaries</td>
            </tr>
            <tr className="row4">
              <td className="sinhala">ෘ</td>
              <td className="sinhala">කෘ</td>
              <td className="english">ru</td>
              <td />
            </tr>
            <tr className="row3">
              <td className="sinhala">ෟ</td>
              <td className="sinhala">චෞ</td>
              <td className="english">au</td>
              <td />
            </tr>
            <tr className="row4">
              <td className="sinhala">ෛ</td>
              <td className="sinhala">මෛ</td>
              <td className="english">I</td>
              <td />
            </tr>
            <tr>
              <td colSpan={4} className="title2">Nasal Sound Auxiliaries</td>
            </tr>
            <tr className="row3">
              <td className="sinhala">ඬ</td>
              <td className="sinhala">හඬ</td>
              <td className="english">nnda</td>
              <td />
            </tr>
            <tr className="row4">
              <td className="sinhala">ඳ</td>
              <td className="sinhala">හඳ</td>
              <td className="english">nndha</td>
              <td />
            </tr>
            <tr className="row3">
              <td className="sinhala">ඟ</td>
              <td className="sinhala">ගඟ</td>
              <td className="english">nnga</td>
              <td />
            </tr>
          </tbody>
        </table>
      </td>
      <td>
        <table>
          <tbody>
            <tr>
              <td colSpan={12} className="title">Consonants</td>
            </tr>
            <tr>
              <td colSpan={5} className="title2">Common</td>
              <td colSpan={3} className="title2">Aspirated</td>
              <td colSpan={2} className="title2">Special</td>
              <td colSpan={2} className="title2">Standalone</td>
            </tr>
            <tr className="row5">
              <td className="sinhala">ක</td>
              <td className="english">k</td>
              <td className="sinhala">බ</td>
              <td className="english">b</td>
              <td />
              <td className="sinhala">ඛ</td>
              <td className="english">kh</td>
              <td className="english">K</td>
              <td className="sinhala">ඹ</td>
              <td className="english">B</td>
              <td className="sinhala">ං</td>
              <td className="english">\n</td>
            </tr>
            <tr className="row6">
              <td className="sinhala">ග</td>
              <td className="english">g</td>
              <td className="sinhala">ම</td>
              <td className="english">m</td>
              <td />
              <td className="sinhala">ඝ</td>
              <td className="english">gh</td>
              <td className="english">G</td>
              <td className="sinhala">ශ</td>
              <td className="english">sh</td>
              <td className="sinhala">ඃ</td>
              <td className="english">\h</td>
            </tr>
            <tr className="row5">
              <td className="sinhala">ච</td>
              <td className="english">ch</td>
              <td className="sinhala">ය</td>
              <td className="english">y</td>
              <td />
              <td className="sinhala">ඡ</td>
              <td className="english">Ch</td>
              <td />
              <td className="sinhala">ෂ</td>
              <td className="english">Sh</td>
              <td className="sinhala">ඞ</td>
              <td className="english">\N</td>
            </tr>
            <tr className="row6">
              <td className="sinhala">ජ</td>
              <td className="english">j</td>
              <td className="sinhala">ර</td>
              <td className="english">r</td>
              <td />
              <td className="sinhala">ඨ</td>
              <td className="english">T</td>
              <td />
              <td className="sinhala">ෆ</td>
              <td className="english">f</td>
              <td className="sinhala">ඍ</td>
              <td className="english">\R</td>
            </tr>
            <tr className="row5">
              <td className="sinhala">ට</td>
              <td className="english">t</td>
              <td className="sinhala">ල</td>
              <td className="english">l</td>
              <td />
              <td className="sinhala">ඪ</td>
              <td className="english">D</td>
              <td />
              <td className="sinhala">ඥ</td>
              <td className="english">GN</td>
              <td />
              <td />
            </tr>
            <tr className="row6">
              <td className="sinhala">ඩ</td>
              <td className="english">d</td>
              <td className="sinhala">ව</td>
              <td className="english">w</td>
              <td className="english">v</td>
              <td className="sinhala">ථ</td>
              <td className="english">Th</td>
              <td />
              <td className="sinhala">ඤ</td>
              <td className="english">KN</td>
              <td />
              <td />
            </tr>
            <tr className="row5">
              <td className="sinhala">ත</td>
              <td className="english">th</td>
              <td className="sinhala">ස</td>
              <td className="english">s</td>
              <td />
              <td className="sinhala">ධ</td>
              <td className="english">Dh</td>
              <td />
              <td className="sinhala">ඣ</td>
              <td className="english">q</td>
              <td />
              <td />
            </tr>
            <tr className="row6">
              <td className="sinhala">ද</td>
              <td className="english">dh</td>
              <td className="sinhala">හ</td>
              <td className="english">h</td>
              <td />
              <td className="sinhala">ඵ</td>
              <td className="english">ph</td>
              <td className="english">P</td>
              <td className="sinhala">ළු</td>
              <td className="english">Lu</td>
              <td />
              <td />
            </tr>
            <tr className="row5">
              <td className="sinhala">න</td>
              <td className="english">n</td>
              <td className="sinhala">ණ</td>
              <td className="english">N</td>
              <td />
              <td className="sinhala">භ</td>
              <td className="english">bh</td>
              <td />
              <td className="sinhala">ළූ</td>
              <td className="english">Luu</td>
              <td />
              <td />
            </tr>
            <tr className="row6">
              <td className="sinhala">ප</td>
              <td className="english">p</td>
              <td className="sinhala">ළ</td>
              <td className="english">L</td>
              <td />
              <td />
              <td />
              <td />
              <td />
              <td />
              <td />
              <td />
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
    <tr>
      <td colSpan={3}>
        <table>
          <tbody>
            <tr>
              <td colSpan={13} className="title">Deriving Consonants</td>
            </tr>
            <tr className="row7 english">
              <td>k</td>
              <td>ka</td>
              <td>kaa</td>
              <td>kA</td>
              <td>kAa</td>
              <td>ki</td>
              <td>kie</td>
              <td>ku</td>
              <td>kuu</td>
              <td>ke</td>
              <td>kei</td>
              <td>ko</td>
              <td>koe</td>
            </tr>
            <tr className="row8 sinhala">
              <td>ක්</td>
              <td>ක</td>
              <td>කා</td>
              <td>කැ</td>
              <td>කෑ</td>
              <td>කි</td>
              <td>කී</td>
              <td>කු</td>
              <td>කූ</td>
              <td>කෙ</td>
              <td>කේ</td>
              <td>කො</td>
              <td>කෝ</td>
            </tr>
            <tr className="row7 english">
              <td>kau</td>
              <td>kra</td>
              <td>kraa</td>
              <td>krA</td>
              <td>krAa</td>
              <td>kri</td>
              <td>krie</td>
              <td>kru</td>
              <td>kruu</td>
              <td>kre</td>
              <td>krei</td>
              <td>kro</td>
              <td>kroe</td>
            </tr>
            <tr className="row8 sinhala">
              <td>කෞ</td>
              <td>ක්‍ර</td>
              <td>ක්‍රා</td>
              <td>ක්‍රැ</td>
              <td>ක්‍රෑ</td>
              <td>ක්‍රි</td>
              <td>ක්‍රී</td>
              <td>කෘ</td>
              <td>කෲ</td>
              <td>ක්‍රෙ</td>
              <td>ක්‍රේ</td>
              <td>ක්‍රො</td>
              <td>ක්‍රෝ</td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
  </tbody>
</table>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default UcscScheme;
