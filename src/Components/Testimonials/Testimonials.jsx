import React, { useRef } from 'react';
import './Testimonials.css';
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';
import user_1 from '../../assets/kishorekm.jpg';
import user_2 from '../../assets/Abi.jpg';
import user_3 from '../../assets/kiran.jpg';
import user_4 from '../../assets/jeeva.jpg';
import user_5 from '../../assets/vasu.jpg';

const Testimonials = () => {
  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if (tx > -80) { // 5 slides => 5 x 20% = 100%, max tx = -80%
      tx -= 20;
      slider.current.style.transform = `translateX(${tx}%)`;
    }
  };

  const slideBackward = () => {
    if (tx < 0) {
      tx += 20;
      slider.current.style.transform = `translateX(${tx}%)`;
    }
  };

  return (
    <div className='testimonials'>
      <img src={next_icon} alt='Next' className='next-btn' onClick={slideForward} />
      <img src={back_icon} alt='Back' className='back-btn' onClick={slideBackward} />
      <div className='slider'>
        <ul ref={slider}>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_1} alt='User 1' />
                <div>
                  <h3>Kishore K M</h3>
                  <span>Frontend UI/UX</span>
                </div>
              </div>
              <p>
                Frontend development and UI/UX design are key aspects of creating a seamless, engaging, and functional user experience.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_2} alt='User 2' />
                <div>
                  <h3>V S Abhiram</h3>
                  <span>Backend</span>
                </div>
              </div>
              <p>
                Backend development is the server-side of applications where logic, data handling, and security are managed.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_3} alt='User 3' />
                <div>
                  <h3>Kiran</h3>
                  <span>SMVEC, Pondy</span>
                </div>
              </div>
              <p>
                KidsLearn.com makes learning fun and easy! The interactive math games and science videos keep kids excited to learn more.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_4} alt='User 4' />
                <div>
                  <h3>Jeeva</h3>
                  <span>SMVEC, Pondy</span>
                </div>
              </div>
              <p>
                My child loves the interactive math games on KidsLearn.com. It’s engaging and very effective for quick learning.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_5} alt='User 5' />
                <div>
                  <h3>Vasanth Kumar</h3>
                  <span>Designer</span>
                </div>
              </div>
              <p>
                Great UI/UX principles help in creating immersive, usable apps. It's the heart of user satisfaction in design.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
