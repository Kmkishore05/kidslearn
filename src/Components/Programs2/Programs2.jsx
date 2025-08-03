import React from 'react';
import { Link } from 'react-router-dom';
import './Programs2.css';
import program_4 from '../../assets/program-4.png';
import program_5 from '../../assets/program-5.png';
import program_6 from '../../assets/program-6.png';
import program_icon_4 from '../../assets/program-icon-4.png';
import program_icon_5 from '../../assets/program-icon-5.png';
import program_icon_6 from '../../assets/program-icon-6.png';

const Programs2 = () => {
  return (
    <div className='programs-container'>
      <div className="program">
        <Link to="/twodivisionpage4">
          <img src={program_4} alt=""/>
          <div className='caption'>
            <img src={program_icon_4} alt="" />
            <p>Science</p>
          </div>
        </Link>
      </div>
      <div className="program">
        <Link to="/twodivisionpage5">
          <img src={program_5} alt=""/>
          <div className='caption'>
            <img src={program_icon_5} alt="" />
            <p>Geology</p>
          </div>
        </Link>
      </div>
      <div className="program">
        <Link to="/twodivisionpage6">
          <img src={program_6} alt=""/>
          <div className='caption'>
            <img src={program_icon_6} alt="" />
            <p>Logic</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Programs2;
