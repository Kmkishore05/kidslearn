import React, { useState } from 'react';
import '../Qr/QRCodePage.css';
import logo from '../../assets/logo.png';
import Modal from '../Modal';  
import robo from '../../assets/robot.jpg'

const QRCodePage2 = () => {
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
        <h1 className="title">ROBOTS</h1>
      </header>

      <main className="content">
        <section className="qr-section">
          <img src={robo}alt="QR Code" className="qr-code" />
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
           <p>A robot is a machine designed to execute tasks autonomously or semi-autonomously, often mimicking human or animal behavior. Robots can range from simple mechanical devices to highly complex systems with artificial intelligence, capable of learning and adapting to new environments. They are used in various fields, including manufacturing, healthcare, space exploration, and everyday consumer products. Robotics continues to evolve, integrating advanced sensors, AI, and connectivity, enhancing their capabilities and applications in modern society.</p>
        </section>
        <button className='but'>Explore more 〉〉</button>
      </main>
    </div>

  );
};

export default QRCodePage2;
