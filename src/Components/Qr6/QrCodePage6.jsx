import React, { useState } from 'react';
import '../Qr/QRCodePage.css';
import logo from '../../assets/logo.png';
import Modal from '../Modal';  

const QRCodePage3 = () => {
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
        <h1 className="title">LOGIC</h1>
      </header>

      <main className="content">
        <section className="qr-section">
          <img src='path_to_qr_code_image' alt="QR Code" className="qr-code" />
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
           <p>Logic is the systematic study of reasoning and principles that govern valid arguments and sound decision-making. It involves analyzing the structure of statements and arguments, identifying patterns, and ensuring that conclusions follow logically from premises. Logic is foundational in disciplines like mathematics, computer science, and philosophy, where it is used to develop algorithms, solve problems, and construct coherent arguments. By applying logical principles, one can distinguish between valid and fallacious reasoning, ensuring clarity and consistency in thought processes.</p>
        </section>
        <button className='but'>Explore more 〉〉</button>
      </main>
    </div>
  );
};

export default QRCodePage3;
