import React, { useState } from 'react';
import './Explore.css';

import mercuryImg from '../../assets/mercury.jpg';
import venusImg from '../../assets/venus.jpg';
import earthImg from '../../assets/earth.jpg';
import marsImg from '../../assets/mars.jpg';
import jupiterImg from '../../assets/jupiter.jpg';
import saturnImg from '../../assets/saturn.jpg';
import uranusImg from '../../assets/uranus.jpg';
import neptuneImg from '../../assets/neptune.jpg';
import blackholeImg from '../../assets/blackhole.png';
import spacecraftImg from '../../assets/spacecraft.jpg';
import logo from '../../assets/logo.png'


const Explore = () => {
  const [popup, setPopup] = useState(null);

  const planetData = [
    { name: 'MERCURY', imgSrc: mercuryImg, description: 'Mercury is the smallest planet in our solar system and closest to the Sun.' },
    { name: 'VENUS', imgSrc: venusImg, description: 'Venus is the second planet from the Sun and has a thick, toxic atmosphere.' },
    { name: 'EARTH', imgSrc: earthImg, description: 'Earth is the third planet from the Sun and the only known planet with life.' },
    { name: 'MARS', imgSrc: marsImg, description: 'Mars is the fourth planet from the Sun and is known as the Red Planet.' },
    { name: 'JUPITER', imgSrc: jupiterImg, description: 'Jupiter is the largest planet in our solar system and has a Great Red Spot.' },
    { name: 'SATURN', imgSrc: saturnImg, description: 'Saturn is the sixth planet from the Sun, famous for its stunning ring system.' },
    { name: 'URANUS', imgSrc: uranusImg, description: 'Uranus is the seventh planet from the Sun and has a unique sideways rotation.' },
    { name: 'NEPTUNE', imgSrc: neptuneImg, description: 'Neptune is the eighth planet from the Sun and is known for its strong winds.' },
    { name: 'BLACKHOLE', imgSrc: blackholeImg, description: 'A black hole is a region in space where gravity is so strong that nothing can escape from it.' },
    { name: 'SPACE CRAFT', imgSrc: spacecraftImg, description: 'Spacecraft are vehicles designed for travel or operation in outer space.' },
  ];

  const handlePlanetClick = (planet) => {
    setPopup(planet);
  };

  const handleClosePopup = () => {
    setPopup(null);
  };

  return (
    <main className='body3'>
    <div className="explore-container" onClick={handleClosePopup}>
      <div className="header2">
      <img src={logo} alt="Logo" className="logo2" />
      <h1 className="title2">SOLAR SYSTEM</h1>
      </div>
      <div className="grid">
        {planetData.map((planet) => (
          <div key={planet.name} className="grid-item" onClick={(e) => {
            e.stopPropagation(); // Prevent closing popup when clicking the image
            handlePlanetClick(planet);
          }}>
            <img src={planet.imgSrc} alt={planet.name} className="planet-img" />
            <div className="label1">{planet.name}</div>
          </div>
        ))}
      </div>

      {popup && (
        <div className="popup1" onClick={(e) => e.stopPropagation()}>
          <div className="popup-content1">
            <img src={popup.imgSrc} alt={popup.name} className="popup-img" />
            <h2>{popup.name}</h2>
            <p>{popup.description}</p>
            <button className="close-button1" onClick={handleClosePopup}>Close</button>
          </div>
        </div>
      )}
    </div>
    </main>
  );
};

export default Explore;
