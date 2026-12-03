import './AboutContentStyle.css';
import React from 'react';
const skillGroups = [
  {title:'AI & GENERATIVE AI',items:['AI Agents','Large Language Models','RAG','Embeddings','MCP','Prompt Engineering']},
  {title:'FRAMEWORKS & TOOLS',items:['LangChain','Langfuse','AutoGen','Azure AI Foundry','Vector Databases','Claude','OpenAI','Gemini','GitHub Copilot']},
  {title:'BACKEND & CLOUD',items:['Python','C#','.NET Core','FastAPI','Node.js','Express.js','Azure Functions','SQL','MongoDB','Azure Storage']},
  {title:'FRONTEND & MORE',items:['Angular','React','JavaScript','HTML','CSS','Tailwind CSS','Bootstrap','C++','C']}
];
const AboutContent = () => <div className="section-inner about-page">
  <section className="about-intro"><div><p className="overline">ABOUT ME</p><h2>Curious by nature.<br/><em>Builder by choice.</em></h2></div><div><p>I’m Sarthak Goyal, an AI engineer and full-stack developer at Xceedance, working on enterprise applications that bring intelligent automation and software engineering together.</p><p>From AI agents and LLM-powered development workflows to Angular and .NET applications, I enjoy turning complex ideas into useful solutions.</p><a className="btn" href="/Sarthak_Goyal_Resume_Dev.pdf" target="_blank" rel="noreferrer">View resume ↗</a></div></section>
  <div className="about-stats"><div><strong>AI +</strong><span>FULL-STACK FOCUS</span></div><div><strong>350+</strong><span>LEETCODE PROBLEMS</span></div><div><strong>9.14</strong><span>B.TECH CGPA</span></div><div><strong>HBTU</strong><span>IT BRONZE MEDAL</span></div></div>
  <section className="about-section"><div className="section-label"><span>MY TOOLKIT</span><span>TOOLS BEHIND THE WORK</span></div><h2>Made with <em>many tools.</em></h2><div className="skill-groups">{skillGroups.map(g=><article key={g.title}><h3>{g.title}</h3><div className="skill-pills">{g.items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div></section>
  <section className="about-section education-section"><div className="section-label"><span>EDUCATION & LEARNING</span><span>ALWAYS LEARNING</span></div><div className="education-grid"><h2>The foundation for <em>what’s next.</em></h2><div><article><p className="overline">2021 — 2025</p><h3>Harcourt Butler Technical University</h3><p>B.Tech in Information Technology · CGPA 9.14</p><p>Bronze medal in the IT branch and fourth place among 100+ college hackathon teams.</p></article><article><p className="overline">CONTINUOUS LEARNING</p><h3>Exploring the AI ecosystem</h3><p>Anthropic courses: Claude Code with Anthropic API, Claude Code in Action, Introduction to MCP and Introduction to Agent Skills.</p></article></div></div></section>
</div>;
export default AboutContent;
