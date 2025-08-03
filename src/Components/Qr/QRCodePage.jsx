import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate hook
import './QRCodePage.css';
import solar from '../../assets/Solarqr.png';
import logo from '../../assets/logo.png';
import Modal from '../Modal';  

const QRCodePage = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();  // Initialize the navigate function

  const handleInfoClick = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleExploreMoreClick = () => {
    navigate('/explore');  // Navigate to the "Explore" page
  };

  return (
    <div className="qr-page">
      <header className="header">
        <img src={logo} alt="Logo" className="logo" />
        <h1 className="title">SOLAR SYSTEM</h1>
      </header>

      <main className="content">
        <section className="qr-section">
          <img src={solar} alt="QR Code" className="qr-code" />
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
          <p>The Solar System is a vast and fascinating region of space centered around the Sun, a glowing star that provides the energy necessary for life on Earth. It includes eight unique planets, from the rocky inner planets like Mercury and Venus to the gas giants like Jupiter and Saturn. Beyond the planets, there are moons, asteroids, comets, and dwarf planets like Pluto, all orbiting the Sun. Each planet has its own characteristics, from Earth's blue oceans to Saturn's magnificent rings. The Solar System is just one of billions in the Milky Way galaxy, but it is our cosmic home.</p>
        </section>
        <button onClick={handleExploreMoreClick}>Explore more 〉〉</button>  {/* Add onClick event */}
      </main>
    </div>
  );
};

export default QRCodePage;
