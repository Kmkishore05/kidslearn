import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';
import dark_arrow from '../../assets/dark-arrow.png';

const Hero = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate('/explorebutton');
  };

  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>We Ensure Where Fun Meets Education</h1>
        <p>
          At KidsLearn, we blend education with fun, making learning an exciting adventure.
          Through engaging activities and valuable lessons, we help young minds thrive joyfully.
        </p>
        <button className='btn' onClick={handleExploreClick}>
          Explore more <img src={dark_arrow} alt='' />
        </button>
      </div>
    </div>
  );
};

export default Hero;

