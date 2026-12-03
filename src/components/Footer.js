import React from 'react';
import './FooterStyle.css';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { SiLeetcode, SiCodingninjas } from 'react-icons/si';
import { Link } from 'react-router-dom';
const Footer = () => <footer className="footer"><div className="footer-container">
  <div><p className="footer-eyebrow">LET'S BUILD SOMETHING</p><h2>Have an idea?<br/><span>Let's connect.</span></h2><a className="footer-email" href="mailto:2003sarthakgoyal@gmail.com">2003sarthakgoyal@gmail.com ↗</a></div>
  <div className="footer-links"><p>FIND ME ONLINE</p><a href="https://github.com/2003sarthak" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/> GitHub ↗</a><a href="https://www.linkedin.com/in/sarthak-goyal-181996227/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/> LinkedIn ↗</a><a href="https://leetcode.com/sg_goyal225/" target="_blank" rel="noreferrer"><SiLeetcode/> LeetCode ↗</a><a href="https://www.codingninjas.com/studio/profile/sg_goyal225" target="_blank" rel="noreferrer"><SiCodingninjas/> Coding Ninjas ↗</a><a href="https://api.whatsapp.com/send/?phone=918791719046" target="_blank" rel="noreferrer"><FaWhatsapp/> WhatsApp ↗</a></div>
</div><div className="footer-bottom"><Link to="/" className="brand">sarthak<span>.</span></Link><span>© {new Date().getFullYear()} SARTHAK GOYAL · NOIDA, INDIA</span></div></footer>;
export default Footer;
