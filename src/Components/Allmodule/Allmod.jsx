import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom
import "../../Components/Allmodule/Allmod.css"
import gif from "../../assets/space.gif";


function Allmod() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState([]);
  const navigate = useNavigate(); // Initialize the useNavigate hook

  const options = [
    'Space',
    'Math',
    'Science',
    'Logic',
    'Geology',
    'Robotics'
  ];

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value) {
      const filtered = options.filter(option =>
        option.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredOptions(filtered);
    } else {
      setFilteredOptions([]);
    }
  };

  const handleOptionClick = (option) => {
    setSearchTerm(option);
    setFilteredOptions([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm) {
      // Use navigate to go to a specific route based on the search term
      navigate(`/${searchTerm.toLowerCase()}`);
    }
  };

  return (
    <div className="hero-section">
      <div className="content">
        <h1 className="title">Learn With Fun</h1>
        <form className="search-bar" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search our Modules, e.g. Space"
            value={searchTerm}
            onChange={handleInputChange}
          />
          <button type="submit">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
              <path fill="none" d="M0 0h24v24H0z"/>
              <path d="M11 2a9 9 0 016.32 15.52l4.19 4.19-1.41 1.41-4.19-4.19A9 9 0 1111 2zm0 2a7 7 0 100 14 7 7 0 000-14z"/>
            </svg>
          </button>
          {filteredOptions.length > 0 && (
            <ul className="dropdown-menu">
              {filteredOptions.map((option, index) => (
                <li key={index} className="dropdown-item" onClick={() => handleOptionClick(option)}>
                  {option}
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>
      <div className="astronaut">
        <img src={gif} alt="Astronaut" />
      </div>
    </div>
  );
}

export default Allmod;
