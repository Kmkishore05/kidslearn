import React, { useEffect, useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from '../../firebase';
import './Navbar.css';
import logo from '../../assets/logo.png';
import menu_icon from '../../assets/menu-icon.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        setEmail(user.email);
      } else {
        setIsLoggedIn(false);
        setEmail('');
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const toggleMenu = () => {
    setMobileMenu(!mobileMenu);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        setIsLoggedIn(false);
        setEmail('');
        setShowDropdown(false);
      })
      .catch((error) => {
        console.error('Error signing out:', error);
      });
  };

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <img src={menu_icon} alt='Menu' className='menu-icon' onClick={toggleMenu} />
      <ul className={mobileMenu ? 'show-mobile-menu' : ''}>
        <li>
          <ScrollLink to='Hero' smooth={true} offset={0} duration={500} onClick={toggleMenu}>
            Home
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to='program' smooth={true} offset={-280} duration={500} onClick={toggleMenu}>
            AR/3D Content
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to='about' smooth={true} offset={-150} duration={500} onClick={toggleMenu}>
            About us
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to='testimonials' smooth={true} offset={-240} duration={500} onClick={toggleMenu}>
            Testimonials
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to='contact' smooth={true} offset={-240} duration={500} className='btn' onClick={toggleMenu}>
            Contact us
          </ScrollLink>
        </li>
        <li className="auth">
          {isLoggedIn ? (
            <div className='dropdown'>
              <span className='email-display' onClick={toggleDropdown}>
                {email}
              </span>
              {showDropdown && (
                <div className='dropdown-menu'>
                  <li>
  <Link to='/Prof' className='btn'>
    Profile
  </Link>
</li>
                  <button onClick={handleLogout} className='dropdown-item'>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <ScrollLink to='/login' className='btn'>
              Login
            </ScrollLink>
          )}
        </li>
      </ul>
      <img src={logo} alt="Logo" className='logo' />
    </nav>
  );
};

export default Navbar;
