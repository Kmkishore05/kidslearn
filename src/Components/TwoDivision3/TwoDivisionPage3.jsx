import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Twodivision/TwoDivisionPage.css';
import arImage from '../../assets/ar-image.png';  
import threeDImage from '../../assets/3d-image.png';  

const twodivisionpage3 = () => {
  const navigate = useNavigate();

  const handleImageClick = (path) => {
    navigate(path);
  };

  return (
    <div className="two-division-page">
      <div className="section">
        <div className="card">
          <div className="card-front">
            <h1>Learn Through AR</h1>
            <img 
              src={arImage} 
              alt="Go to AR content" 
              className="small-image" 
              onClick={() => handleImageClick('/qrcodepage3')}
            />
          </div>
          <div className="card-back">
            <h1>AR Content</h1>
            <img 
              src={arImage} 
              alt="Explore AR" 
              className="small-image" 
              onClick={() => handleImageClick('/qrcodepage3')}
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>

      <div className="section">
        <div className="card">
          <div className="card-front">
            <h1>Learn Through 3D</h1>
            <img 
              src={threeDImage} 
              alt="Go to 3D content" 
              className="small-image" 
              onClick={() => handleImageClick('/3dpage')}
            />
          </div>
          <div className="card-back">
            <h1>3D Content</h1>
            <img 
              src={threeDImage} 
              alt="Explore 3D" 
              className="small-image" 
              onClick={() => handleImageClick('/3dpage')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default twodivisionpage3;
