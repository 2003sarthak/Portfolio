import React, { useState } from 'react';
import './NavbarStyles.css';
import { Link, NavLink } from 'react-router-dom';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import profileImage from '../assets/MyProfileImage.jpg';

const Navbar = ({ theme, setTheme, accent, setAccent }) => {
  const [open, setOpen] = useState(false);
  return <header className="header header-bg">
    <Link to="/" className="brand nav-brand" onClick={() => setOpen(false)}><img src={profileImage} alt="Sarthak Goyal" className="nav-avatar"/><span className="brand-name">sarthak<span>.</span></span></Link>
    <nav aria-label="Main navigation" className={open ? 'nav-menu active' : 'nav-menu'}>
      {[['/','Home'],['/project','Projects'],['/about','About'],['/contact','Contact']].map(([path,label]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
    </nav>
    <div className="nav-controls"><div className="accent-control" aria-label="Accent colour">{[['gold','Gold'],['violet','Violet'],['cyan','Cyan']].map(([value,label]) => <button key={value} className={'accent-dot '+value} onClick={() => setAccent(value)} aria-label={label+' accent'} aria-pressed={accent===value}/>)}</div>
    <button className="theme-toggle" onClick={() => setTheme(theme==='dark'?'light':'dark')} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'}>{theme==='dark'?<FaSun/>:<FaMoon/>}</button>
    <button className="hamburger" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open?<FaTimes/>:<FaBars/>}</button></div>
  </header>;
};
export default Navbar;
