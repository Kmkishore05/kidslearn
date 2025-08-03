import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import Login from './Components/login.jsx';
import Register from './Components/register.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <Routes>
        {/* Route for the Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Route for the Register Page */}
        <Route path="/register" element={<Register />} />

        {/* Default Route (protected by authentication) */}
        <Route path="/*" element={<App />} />
      </Routes>
    </Router>
  </React.StrictMode>
);
