import React, { useState } from "react";
import Modal from 'react-bootstrap/Modal';
import './SchemeColors.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faScroll } from '@fortawesome/free-solid-svg-icons';

function HelakuruScheme() {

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
          aria-labelledby="helakuru-scheme-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title id="helakuru-scheme-modal">Helakuru Translation Scheme</Modal.Title>
          </Modal.Header>
          <Modal.Body className="scheme-modal-body">
            <p className="scheme-modal-help">
              Quick reference for Helakuru phonetic mappings. Scroll sideways on smaller screens.
            </p>
            <div className="table-responsive scheme-table-wrap">
            <table className="table scheme-table">
  <tbody>
    <tr>
      <td>
        <table>
          <tbody>
            <tr className="title">
              <td colSpan={5}>Vowel Sounds</td>
            </tr>
            <tr className="title2">
              <td colSpan={2}>Short</td>
              <td colSpan={3}>Long</td>
            </tr>
            <tr className="row1">
              <td className="sinhala">අ</td>
              <td className="english">a</td>
              <td className="sinhala">ආ</td>
              <td className="english">aa</td>
              <td />
            </tr>
            <tr className="row2">
              <td className="sinhala">ඇ</td>
              <td className="english">A</td>
              <td className="sinhala">ඈ</td>
              <td className="english">Aa</td>
              <td className="english">AA</td>
            </tr>
            <tr className="row1">
              <td className="sinhala">ඉ</td>
              <td className="english">i</td>
              <td className="sinhala">ඊ</td>
              <td className="english">ii</td>
              <td />
            </tr>
            <tr className="row2">
              <td className="sinhala">එ</td>
              <td className="english">e</td>
              <td className="sinhala">ඒ</td>
              <td className="english">ee</td>
              <td />
            </tr>
            <tr className="row1">
              <td className="sinhala">ඔ</td>
              <td className="english">o</td>
              <td className="sinhala">ඕ</td>
              <td className="english">oo</td>
              <td />
            </tr>
            <tr className="row2">
              <td className="sinhala">උ</td>
              <td className="english">u</td>
              <td className="sinhala">ඌ</td>
              <td className="english">uu</td>
              <td />
            </tr>
            <tr className="row1">
              <td colSpan={2} />
              <td className="sinhala">ඖ</td>
              <td className="english">au</td>
              <td className="english">ou</td>
            </tr>
          </tbody>
        </table>
      </td>
      <td>
        <table>
          <tbody>
            <tr className="title">
              <td colSpan={4}>Auxiliaries</td>
            </tr>
            <tr className="title2">
              <td colSpan={4}>Special Auxiliaries</td>
            </tr>
            <tr className="row3">
              <td colSpan={2} className="sinhala">්‍ය</td>
              <td colSpan={2} className="english">Y</td>
            </tr>
            <tr className="title2">
              <td colSpan={4}>Vowel Sound Auxiliaries</td>
            </tr>
            <tr className="row4">
              <td colSpan={2} className="sinhala">ෘ</td>
              <td colSpan={2} className="english">ru</td>
            </tr>
            <tr className="row3">
              <td colSpan={2} className="sinhala">ෟ</td>
              <td colSpan={2} className="english">au</td>
            </tr>
            <tr className="row4">
              <td colSpan={2} className="sinhala">ෛ</td>
              <td colSpan={2} className="english">ai</td>
            </tr>
            <tr className="title2">
              <td colSpan={4}>Nasal Sound Auxiliaries</td>
            </tr>
            <tr className="row3">
              <td className="sinhala">ඬ</td>
              <td className="english">zda</td>
              <td colSpan={2} />
            </tr>
            <tr className="row4">
              <td className="sinhala">ඳ</td>
              <td className="english">zdha</td>
              <td colSpan={2} className="english">zqa</td>
            </tr>
            <tr className="row3">
              <td className="sinhala">ඟ</td>
              <td className="english">zga</td>
              <td colSpan={2} />
            </tr>
          </tbody>
        </table>
      </td>
      <td>
        <table>
          <tbody>
            <tr className="title">
              <td colSpan={12}>Consonants</td>
            </tr>
            <tr className="row5">
              <td className="sinhala">ක</td>
              <td colSpan={2} className="english">k</td>
              <td className="sinhala">බ</td>
              <td className="english">b</td>
              <td className="sinhala">ඛ</td>
              <td className="english">kh</td>
              <td className="sinhala">ඹ</td>
              <td colSpan={2} className="english">B</td>
              <td className="sinhala">ං</td>
              <td className="english">x</td>
            </tr>
            <tr className="row6">
              <td className="sinhala">ග</td>
              <td colSpan={2} className="english">g</td>
              <td className="sinhala">ම</td>
              <td className="english">m</td>
              <td className="sinhala">ඝ</td>
              <td className="english">gh</td>
              <td className="sinhala">ශ</td>
              <td colSpan={2} className="english">sh</td>
              <td className="sinhala">ඃ</td>
              <td className="english">H</td>
            </tr>
            <tr className="row5">
              <td className="sinhala">ච</td>
              <td colSpan={2} className="english">ch</td>
              <td className="sinhala">ය</td>
              <td className="english">y</td>
              <td className="sinhala">ඡ</td>
              <td className="english">chh</td>
              <td className="sinhala">ෂ</td>
              <td className="english">S</td>
              <td className="english">Sh</td>
              <td className="sinhala">ඬ</td>
              <td className="english">X</td>
            </tr>
            <tr className="row6">
              <td className="sinhala">ජ</td>
              <td colSpan={2} className="english">j</td>
              <td className="sinhala">ර</td>
              <td className="english">r</td>
              <td className="sinhala">ඨ</td>
              <td className="english">T</td>
              <td className="sinhala">ෆ</td>
              <td colSpan={2} className="english">f</td>
              <td rowSpan={6} />
              <td rowSpan={6} />
            </tr>
            <tr className="row5">
              <td className="sinhala">ට</td>
              <td colSpan={2} className="english">t</td>
              <td className="sinhala">ල</td>
              <td className="english">l</td>
              <td className="sinhala">ඪ</td>
              <td className="english">D</td>
              <td className="sinhala">ඥ</td>
              <td colSpan={2} className="english">zh</td>
            </tr>
            <tr className="row6">
              <td className="sinhala">ඩ</td>
              <td colSpan={2} className="english">d</td>
              <td className="sinhala">ව</td>
              <td className="english">w</td>
              <td className="sinhala">ථ</td>
              <td className="english">thh</td>
              <td className="sinhala">ඤ</td>
              <td colSpan={2} className="english">zk</td>
            </tr>
            <tr className="row5">
              <td className="sinhala">ත</td>
              <td colSpan={2} className="english">th</td>
              <td className="sinhala">ස</td>
              <td className="english">s</td>
              <td className="sinhala">ධ</td>
              <td className="english">dhha</td>
              <td className="sinhala">ඣ</td>
              <td colSpan={2} className="english">J</td>
            </tr>
            <tr className="row6">
              <td className="sinhala">ද</td>
              <td className="english">dh</td>
              <td className="english">q</td>
              <td className="sinhala">හ</td>
              <td className="english">h</td>
              <td className="sinhala">ඵ</td>
              <td className="english">ph</td>
              <td className="sinhala">ළු</td>
              <td colSpan={2} className="english">Lu</td>
            </tr>
            <tr className="row5">
              <td className="sinhala">න</td>
              <td colSpan={2} className="english">n</td>
              <td className="sinhala">ණ</td>
              <td className="english">N</td>
              <td className="sinhala">භ</td>
              <td className="english">bh</td>
              <td className="sinhala">ළූ</td>
              <td colSpan={2} className="english">Luu</td>
            </tr>
            <tr className="row6">
              <td className="sinhala">ප</td>
              <td colSpan={2} className="english">p</td>
              <td className="sinhala">ළ</td>
              <td className="english">L</td>
              <td colSpan={7} />
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
    <tr>
      <td colSpan={3}>
        <table>
          <tbody>
            <tr className="title">
              <td colSpan={13}>Deriving Consonants</td>
            </tr>
            <tr className="sinhala row7">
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
            <tr className="english row8" >
              <td>k</td>
              <td>ka</td>
              <td>kaa</td>
              <td>kA</td>
              <td>kAa</td>
              <td>ki</td>
              <td>kii</td>
              <td>ku</td>
              <td>kuu</td>
              <td>ke</td>
              <td>kee</td>
              <td>ko</td>
              <td>koo</td>
            </tr>
            <tr className="sinhala row7">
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
            <tr className="english row8">
              <td>kra</td>
              <td>kraa</td>
              <td>kraa</td>
              <td>krA</td>
              <td>krAa</td>
              <td>kri</td>
              <td>krii</td>
              <td>kru</td>
              <td>kruu</td>
              <td>kre</td>
              <td>kree</td>
              <td>kro</td>
              <td>kroo</td>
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

export default HelakuruScheme;
