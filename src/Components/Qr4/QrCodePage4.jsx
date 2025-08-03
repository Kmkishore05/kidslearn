import React, { useState } from 'react';
import '../Qr/QRCodePage.css';
import logo from '../../assets/logo.png';
import Modal from '../Modal';
import heart from '../../assets/Heart.png';

const QRCodePage4 = () => {
  const [showModal, setShowModal] = useState(false);

  const handleInfoClick = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="qr-page">
      <header className="header">
        <img src={logo} alt="Logo" className="logo" />
        <h1 className="title">Science</h1>
      </header>

      <main className="content">
        <section className="qr-section">
          <img src={heart} alt="QR Code" className="qr-code" />
          <button className="info-button" onClick={handleInfoClick}>
            ℹ️ Info
          </button>
        </section>
        <Modal show={showModal} onClose={handleCloseModal}>
          <h2>Step-wise Procedure to Scan</h2>
          <p>1. Open the QR code scanner on your device.</p>
          <p>2. Point your device’s camera at the QR code.</p>
          <p>3. Follow the instructions that appear on your screen.</p>
        </Modal>
        <section className="description">
          <h2>Description</h2>
           <p>Biology is the study of living organisms, exploring their structure, function, growth, and evolution. It encompasses a wide range of fields, including genetics, ecology, and physiology. Biological research helps us understand the complexity of life, from the molecular level to entire ecosystems. This science is crucial for advancements in medicine, agriculture, and environmental conservation, helping to address global challenges such as disease, food security, and biodiversity loss.</p>
        </section>
        <button className='but'>Explore more 〉〉</button>
      </main>
    </div>
  );
};

export default QRCodePage4;
