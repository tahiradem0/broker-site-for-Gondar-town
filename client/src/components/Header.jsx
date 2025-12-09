import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';

const Header = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="logo">BrokerSite</Link>
        <div className="nav-links">
          <Link to="/login" className="nav-link">ይግቡ</Link>
          <Link to="/post-property" className="btn-primary nav-btn">ንብረት ይለጥፉ</Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
