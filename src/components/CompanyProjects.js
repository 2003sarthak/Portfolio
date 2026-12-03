import React from 'react';
const projects = [
  {type:'AGENTIC AI · DEVELOPER TOOLS',title:'AI API & Code Generation Agent',text:'An agentic system that transforms business requirements, text and UI designs into API specifications and backend code, with validation and testing workflows.',tags:['AI agents','LLMs','API generation']},
  {type:'GENERATIVE AI · MODERNIZATION',title:'AI Code Development & Modernization Platform',text:'An AI-powered platform for full-stack code generation, legacy code modernization and developer workflows using LLM orchestration and agentic pipelines.',tags:['LLM orchestration','Automation','Full-stack']},
  {type:'INSURANCE · FULL-STACK AI',title:'DC Rate Load',text:'A full-stack insurance application using Angular and .NET, integrating AI for domain-specific classification and intelligent workflow automation.',tags:['Angular','.NET','AI']}
];
const CompanyProjects = () => <section className="portfolio-section company-projects"><div className="section-inner">
  <div className="section-label"><span>02 / SELECTED WORK</span><span>AT XCEEDANCE</span></div>
  <div className="split-heading"><div><p className="overline">ENTERPRISE PROJECTS</p><h2>Building with <em>intelligence.</em></h2></div><p>A selection of enterprise projects, described at a high level.</p></div>
  <div className="enterprise-grid">{projects.map((p,i)=><article className="enterprise-card" key={p.title}><div className="enterprise-top"><span>{p.type}</span><b>{['✳','⌘','◈'][i]}</b></div><div><h3>{p.title}</h3><p>{p.text}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div>
</div></section>;
export default CompanyProjects;
