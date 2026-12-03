import React from 'react';
import './HeroImagestyle.css';
import IntroImage from '../assets/MainImg.jpg';
import { Link } from 'react-router-dom';
const HeroImage = () => <div className="hero">
  <div className="mask"><img src={IntroImage} alt="" className="intro-img"/></div>
  <div className="content"><p className="hero-eyebrow">AI ENGINEER · FULL-STACK DEVELOPER</p>
    <h1>Building ideas into <span>intelligent solutions.</span></h1>
    <p className="hero-description">Hi, I’m Sarthak. I build AI-powered applications and full-stack experiences at Xceedance.</p>
    <div className="hero-buttons"><Link to="/project" className="btn">Explore my work</Link><Link to="/about" className="btn btn-light">About me</Link></div>
    <div className="hero-location">NOIDA, INDIA <span>✳</span> AI + SOFTWARE ENGINEERING</div>
  </div>
</div>;
export default HeroImage;
