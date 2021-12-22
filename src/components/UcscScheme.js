import React, { useState } from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import './SchemeColors.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faScroll } from '@fortawesome/free-solid-svg-icons';

function UcscScheme() {

    const [lgShow, setLgShow] = useState(false);

  return (
    <Container fluid>
    <Row>
      <Col>
      <Button onClick={() => setLgShow(true)} className="float-end mt-2 mb-3" variant="info"><FontAwesomeIcon icon={faScroll} /> Show Scheme</Button>
      <Modal
        size="lg"
        centered
        show={lgShow}
        onHide={() => setLgShow(false)}
        aria-labelledby="example-modal-sizes-title-lg"
      >
        <Modal.Header closeButton>
          <Modal.Title id="example-modal-sizes-title-lg">
            UCSC Translation Scheme
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <table style={{margin: 'auto'}}>
        <tbody><tr>
            <td rowSpan={5} />
            <td />
            <td />
            <td />
            <td />
            <td />
            <td rowSpan={5} />
          </tr>
          <tr>
            <td colSpan={5} />
          </tr>
          <tr>
            <td style={{textAlign: 'center', verticalAlign: 'top'}}>
              <table style={{margin: 'auto'}}>
                <tbody><tr>
                    <td colSpan={9} className="col1">
                      <p style={{textAlign: 'center'}}>
                        <span className="title">Vowel Sounds</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={3}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Short</span>
                      </p>
                    </td>
                    <td />
                    <td colSpan={5}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Long</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td className="col2">
                      <p>
                        <span className="sinhala">අ</span>
                      </p>
                    </td>
                    <td className="col2">
                      <p>
                        <span className="english">a</span>
                      </p>
                    </td>
                    <td className="col2">
                    </td>
                    <td>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="sinhala">ආ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">aa</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">a)</span>
                      </p>
                    </td>
                    <td className="col3">
                      &nbsp;
                    </td>
                    <td width={30} className="col3">
                    </td>
                  </tr>
                  <tr>
                    <td className="col4">
                      <p>
                        <span className="sinhala">ඇ</span>
                      </p>
                    </td>
                    <td className="col4">
                      <p>
                        <span className="english">A</span>
                      </p>
                    </td>
                    <td className="col4">
                      <p>
                        <span className="english">\a</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col5">
                      <p>
                        <span className="sinhala">ඈ</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">Aa</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">A)</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">ae</span>
                      </p>
                    </td>
                    <td className="col5">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <td className="col2">
                      <p>
                        <span className="sinhala">ඉ</span>
                      </p>
                    </td>
                    <td className="col2">
                      <p>
                        <span className="english">i</span>
                      </p>
                    </td>
                    <td className="col2">
                    </td>
                    <td>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="sinhala">ඊ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">ii</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">i)</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">ie</span>
                      </p>
                    </td>
                    <td width={24} className="col3">
                      <p>
                        <span className="english">ee</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td className="col4">
                      <p>
                        <span className="sinhala">එ</span>
                      </p>
                    </td>
                    <td className="col4">
                      <p>
                        <span className="english">e</span>
                      </p>
                    </td>
                    <td className="col4">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col5">
                      <p>
                        <span className="sinhala">ඒ</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">ea</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">e)</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">ei</span>
                      </p>
                    </td>
                    <td className="col5">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <td className="col2">
                      <p>
                        <span className="sinhala">ඔ</span>
                      </p>
                    </td>
                    <td className="col2">
                      <p>
                        <span className="english">o</span>
                      </p>
                    </td>
                    <td className="col2">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col3">
                      <p>
                        <span className="sinhala">ඕ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">oe</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">o)</span>
                      </p>
                    </td>
                    <td className="col3">
                      &nbsp;
                    </td>
                    <td className="col3">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <td className="col4">
                      <p>
                        <span className="sinhala">උ</span>
                      </p>
                    </td>
                    <td className="col4">
                      <p>
                        <span className="english">u</span>
                      </p>
                    </td>
                    <td className="col4">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col5">
                      <p>
                        <span className="sinhala">ඌ</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">uu</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">u)</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">oo</span>
                      </p>
                    </td>
                    <td className="col5">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <td>
                    </td>
                    <td>
                    </td>
                    <td>
                    </td>
                    <td />
                    <td className="col3">
                      <p>
                        <span className="sinhala">ඖ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">au</span>
                      </p>
                    </td>
                    <td className="col3" />
                    <td className="col3" />
                    <td className="col3" />
                  </tr>
                </tbody></table>
            </td>
            <td />
            <td style={{textAlign: 'center', verticalAlign: 'top'}}>
              <table style={{margin: 'auto'}}>
                <tbody><tr>
                    <td colSpan={4} className="col1">
                      <p style={{textAlign: 'center'}}>
                        <span className="title">Auxiliaries</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={4}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Special Auxiliaries</span>
                      </p>
                    </td>
                  </tr>
                  <tr className="col6">
                    <td>
                      <p>
                        <span className="sinhala">ර්</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>මර්‍</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">\r</span><i>&lt;letter&gt;</i>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">R</span><i>&lt;letter&gt;</i>
                      </p>
                    </td>
                  </tr>
                  <tr className="col7">
                    <td>
                      <p>
                        <span className="sinhala">්‍ය</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>ධ්‍ය</span>‍
                      </p>
                    </td>
                    <td>
                      <p>
                        <i>&lt;letter&gt;</i><span className="english">Y</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <i>&lt;letter&gt;</i><span className="english">\y</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={4}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Vowel Sound Auxiliaries</span>
                      </p>
                    </td>
                  </tr>
                  <tr className="col6">
                    <td>
                      <p>
                        <span className="sinhala">ෘ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>කෘ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <i>&lt;letter&gt;</i><span className="english">ru</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                  </tr>
                  <tr className="col7">
                    <td>
                      <p>
                        <span className="sinhala">ෟ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>චෞ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <i>&lt;letter&gt;</i><span className="english">au</span>
                      </p>
                    </td>
                    <td />
                  </tr>
                  <tr className="col6">
                    <td>
                      <p>
                        <span className="sinhala">ෛ</span> 
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>මෛ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <i>&lt;letter&gt;</i><span className="english">I</span>
                      </p>
                    </td>
                    <td>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={4}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Nasal Sound Auxiliaries</span>
                      </p>
                    </td>
                  </tr>
                  <tr className="col7">
                    <td>
                      <p>
                        <span className="sinhala">ඬ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>හඬ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english"><b>nn</b>da</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                  </tr>
                  <tr className="col6">
                    <td>
                      <p>
                        <span className="sinhala">ඳ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>හඳ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english"><b>nn</b>dha</span>
                      </p>
                    </td>
                    <td>
                    </td>
                  </tr>
                  <tr className="col7">
                    <td>
                      <p>
                        <span className="sinhala">ඟ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span>ගඟ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english"><b>nn</b>ga</span>
                      </p>
                    </td>
                    <td>
                    </td>
                  </tr>
                </tbody></table>
            </td>
            <td />
            <td style={{textAlign: 'center', verticalAlign: 'top'}}>
              <table style={{margin: 'auto'}}>
                <tbody><tr>
                    <td colSpan={15} className="col1">
                      <p style={{textAlign: 'center'}}>
                        <span className="title">Consonants</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={6}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Common</span>
                      </p>
                    </td>
                    <td colSpan={3}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Aspirated</span>
                      </p>
                    </td>
                    <td />
                    <td colSpan={2}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Special</span>
                      </p>
                    </td>
                    <td />
                    <td colSpan={2}>
                      <p style={{textAlign: 'center'}}>
                        <span className="title2">Standalone</span>
                      </p>
                    </td>
                    <td />
                  </tr>
                  <tr>
                    <td className="col6">
                      <p>
                        <span className="sinhala">ක</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">k</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="sinhala">බ</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">b</span>
                      </p>
                    </td>
                    <td className="col6" />
                    <td />
                    <td className="col8">
                      <p>
                        <span className="sinhala">ඛ</span>
                      </p>
                    </td>
                    <td className="col8">
                      <p>
                        <span className="english">kh</span>
                      </p>
                    </td>
                    <td className="col8">
                      <p>
                        <span className="english">K</span>
                      </p>
                    </td>
                    <td />
                    <td className="col3">
                      <p>
                        <span className="sinhala">ඹ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">B</span>
                      </p>
                    </td>
                    <td />
                    <td className="col2">
                      <p>
                        <span className="sinhala">ං</span>
                      </p>
                    </td>
                    <td className="col2">
                      <p>
                        <span className="english">\n</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ග</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">g</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ම</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">m</span>
                      </p>
                    </td>
                    <td className="col7">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col9">
                      <p>
                        <span className="sinhala">ඝ</span>
                      </p>
                    </td>
                    <td className="col9">
                      <p>
                        <span className="english">gh</span>
                      </p>
                    </td>
                    <td className="col9">
                      <p>
                        <span className="english">G</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col5">
                      <p>
                        <span className="sinhala">ශ</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">sh</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col4">
                      <p>
                        <span className="sinhala">ඃ</span>
                      </p>
                    </td>
                    <td className="col4">
                      <p>
                        <span className="english">\h</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td height={19} className="col6">
                      <p>
                        <span className="sinhala">ච</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">ch</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="sinhala">ය</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">y</span>
                      </p>
                    </td>
                    <td className="col6">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col8">
                      <p>
                        <span className="sinhala">ඡ</span>
                      </p>
                    </td>
                    <td className="col8">
                      <p>
                        <span className="english">Ch</span>
                      </p>
                    </td>
                    <td className="col8">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col3">
                      <p>
                        <span className="sinhala">ෂ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">Sh</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col2">
                      <p>
                        <span className="sinhala">ඬ</span>
                      </p>
                    </td>
                    <td className="col2">
                      <p>
                        <span className="english">\N</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td height={19} className="col7">
                      <p>
                        <span className="sinhala">ජ</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">j</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ර</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">r</span>
                      </p>
                    </td>
                    <td className="col7">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col9">
                      <p>
                        <span className="sinhala">ඨ</span>
                      </p>
                    </td>
                    <td className="col9">
                      &nbsp;
                    </td>
                    <td className="col9">
                      <p>
                        <span className="english">T</span>
                      </p>
                    </td>
                    <td />
                    <td className="col5">
                      <p>
                        <span className="sinhala">ෆ</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">f</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col4">
                      <p>
                        <span className="sinhala">ඍ</span>
                      </p>
                    </td>
                    <td className="col4">
                      <p>
                        <span className="english">\R</span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td className="col6">
                      <p>
                        <span className="sinhala">ට</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">t</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="sinhala">ල</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">l</span>
                      </p>
                    </td>
                    <td className="col6">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col8">
                      <p>
                        <span className="sinhala">ඪ</span>
                      </p>
                    </td>
                    <td className="col8">
                      &nbsp;
                    </td>
                    <td className="col8">
                      <p>
                        <span className="english">D</span>
                      </p>
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col3">
                      <p>
                        <span className="sinhala">ඥ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">GN</span>
                      </p>
                    </td>
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ඩ</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">d</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ව</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">w</span>
                      </p>
                    </td>
                    <td className="col7">
                      <span className="english">v</span>
                    </td>
                    <td />
                    <td className="col9">
                      <p>
                        <span className="sinhala">ථ</span>
                      </p>
                    </td>
                    <td className="col9">
                      <p>
                        <span className="english">Th</span>
                      </p>
                    </td>
                    <td className="col9" />
                    <td>
                      &nbsp;
                    </td>
                    <td className="col5">
                      <p>
                        <span className="sinhala">ඤ</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">KN</span>
                      </p>
                    </td>
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td className="col6">
                      <p>
                        <span className="sinhala">ත</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">th</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="sinhala">ස</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">s</span>
                      </p>
                    </td>
                    <td className="col6">
                      &nbsp;
                    </td>
                    <td>
                      &nbsp;
                    </td>
                    <td className="col8">
                      <p>
                        <span className="sinhala">ධ</span>
                      </p>
                    </td>
                    <td className="col8">
                      <p>
                        <span className="english">Dh</span>
                      </p>
                    </td>
                    <td className="col8">
                      &nbsp;
                    </td>
                    <td />
                    <td className="col3">
                      <p>
                        <span className="sinhala">ඣ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">q</span>
                      </p>
                    </td>
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ද</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">dh</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="sinhala">හ</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">h</span>
                      </p>
                    </td>
                    <td className="col7" />
                    <td />
                    <td className="col9">
                      <p>
                        <span className="sinhala">ඵ</span>
                      </p>
                    </td>
                    <td className="col9">
                      <p>
                        <span className="english">ph</span>
                      </p>
                    </td>
                    <td className="col9">
                      <p>
                        <span className="english">P</span>
                      </p>
                    </td>
                    <td />
                    <td className="col5">
                      <p>
                        <span className="sinhala">ළු</span>
                      </p>
                    </td>
                    <td className="col5">
                      <p>
                        <span className="english">Lu</span>
                      </p>
                    </td>
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td className="col6">
                      <p>
                        <span className="sinhala">න</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">n</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="sinhala">ණ</span>
                      </p>
                    </td>
                    <td className="col6">
                      <p>
                        <span className="english">N</span>
                      </p>
                    </td>
                    <td className="col6" />
                    <td />
                    <td className="col8">
                      <p>
                        <span className="sinhala">භ</span>
                      </p>
                    </td>
                    <td className="col8">
                      <p>
                        <span className="english">bh</span>
                      </p>
                    </td>
                    <td className="col8" />
                    <td />
                    <td className="col3">
                      <p>
                        <span className="sinhala">ළූ</span>
                      </p>
                    </td>
                    <td className="col3">
                      <p>
                        <span className="english">Luu</span>
                      </p>
                    </td>
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ප</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">p</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="sinhala">ළ</span>
                      </p>
                    </td>
                    <td className="col7">
                      <p>
                        <span className="english">L</span>
                      </p>
                    </td>
                    <td className="col7" />
                    <td />
                    <td />
                    <td />
                    <td />
                    <td />
                    <td />
                    <td />
                    <td />
                    <td />
                    <td />
                  </tr>
                </tbody></table>
            </td>
          </tr>
          <tr>
            <td colSpan={5} />
          </tr>
          <tr>
            <td colSpan={5}>
              <table style={{margin: 'auto'}}>
                <tbody><tr>
                    <td colSpan={13} className="col1">
                      <p style={{textAlign: 'center'}}>
                        <span><strong>Deriving Consonants</strong></span>
                      </p>
                    </td>
                  </tr>
                  <tr className="col10">
                    <td>
                      <p>
                        <span className="sinhala">ක්</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කා</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කැ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කෑ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කි</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කී</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කු</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කූ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කෙ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කේ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කො</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කෝ</span>
                      </p>
                    </td>
                  </tr>
                  <tr className="col11">
                    <td>
                      <p>
                        <span className="english">k</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">ka</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kaa</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kA</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kAa</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">ki</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kie</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">ku</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kuu</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">ke</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kei</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">ko</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">koe</span>
                      </p>
                    </td>
                  </tr>
                  <tr className="col10">
                    <td>
                      <p>
                        <span className="sinhala">කෞ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍ර</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රා</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රැ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රෑ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රි</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රී</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කෘ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">කෲ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රෙ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රේ</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රො</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="sinhala">ක්‍රෝ</span>
                      </p>
                    </td>
                  </tr>
                  <tr className="col11">
                    <td>
                      <p>
                        <span className="english">kau</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kra</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kraa</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">krA</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">krAa</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kri</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">krie</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kru</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kruu</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kre</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">krei</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kro</span>
                      </p>
                    </td>
                    <td>
                      <p>
                        <span className="english">kroe</span>
                      </p>
                    </td>
                  </tr>
                </tbody></table>
            </td>
          </tr>
          <tr>
            <td colSpan={5} />
          </tr>
        </tbody></table>
        </Modal.Body>
      </Modal>
      </Col>
    </Row>
  </Container>
  );
}

export default UcscScheme;
