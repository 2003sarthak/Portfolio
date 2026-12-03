import React, { useEffect, useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Outlet } from 'react-router-dom';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const [accent, setAccent] = useState(() => localStorage.getItem('portfolio-accent') || 'gold');
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme); }, [theme]);
  useEffect(() => { document.documentElement.dataset.accent = accent; localStorage.setItem('portfolio-accent', accent); }, [accent]);
  return <><Navbar theme={theme} setTheme={setTheme} accent={accent} setAccent={setAccent} /><main><Outlet /></main><Footer /></>;
}
export default App;
