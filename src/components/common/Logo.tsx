import React from 'react';
import './Logo.css';

const Logo: React.FC = () => {
  return (
    <div className="logo-container">
      <div className="logo-icon">
        <div className="logo-sun">
          <div className="sun-center"></div>
          <div className="sun-ray sun-ray-1"></div>
          <div className="sun-ray sun-ray-2"></div>
          <div className="sun-ray sun-ray-3"></div>
          <div className="sun-ray sun-ray-4"></div>
          <div className="sun-ray sun-ray-5"></div>
          <div className="sun-ray sun-ray-6"></div>
          <div className="sun-ray sun-ray-7"></div>
          <div className="sun-ray sun-ray-8"></div>
        </div>
        <div className="logo-cloud">
          <div className="cloud-part cloud-1"></div>
          <div className="cloud-part cloud-2"></div>
          <div className="cloud-part cloud-3"></div>
          <div className="cloud-part cloud-4"></div>
        </div>
      </div>
      <div className="logo-text">
        <span className="logo-title">Weather</span>
        <span className="logo-subtitle">App</span>
      </div>
    </div>
  );
};

export default Logo;
