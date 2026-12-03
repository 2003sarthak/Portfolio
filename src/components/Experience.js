import React from 'react';
import { Link } from 'react-router-dom';
const Experience = () => <section className="portfolio-section experience-block"><div className="section-inner">
  <div className="section-label"><span>01 / EXPERIENCE</span><span>WHAT I DO</span></div>
  <div className="split-heading"><div><p className="overline">ENGINEERING WITH PURPOSE</p><h2>Ideas meet <em>execution.</em></h2></div><p>Building at the intersection of intelligent systems and full-stack development.</p></div>
  <div className="experience-row"><div className="experience-meta">JUN 2025 — PRESENT<br/><span>NOIDA, INDIA</span></div><div><h3>AI Engineer <small>FULL-TIME</small></h3><p className="company-name">Xceedance · Analyst Programmer L1</p><p>Working on enterprise applications using AI agents, LLM workflows, RAG and embeddings, alongside Angular, .NET and Python development.</p><div className="tag-row"><span>GEN AI</span><span>AI AGENTS</span><span>ANGULAR</span><span>.NET</span></div></div></div>
  <div className="experience-row"><div className="experience-meta">JAN 2025 — JUN 2025<br/><span>NOIDA, INDIA</span></div><div><h3>Associate Programmer <small>INTERNSHIP</small></h3><p className="company-name">Xceedance · System Integration</p><p>Contributed to development, testing and deployment of enterprise solutions using .NET and Angular, collaborating on full-stack functionality and integration.</p></div></div>
  <Link to="/about" className="text-link">More about my background ↗</Link>
</div></section>;
export default Experience;
