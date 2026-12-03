import './TempWorkCard.css';
import React from 'react';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
const TempWorkCard = ({imgSrc,title,text,view}) => <article className="My-work">
  <a className="project-image" href={view} target="_blank" rel="noreferrer" aria-label={'Open '+title}><img src={imgSrc} alt={'Preview of '+title} loading="lazy"/><span><FaArrowUpRightFromSquare/></span></a>
  <div className="project-card-body"><div className="project-kicker">PERSONAL PROJECT</div><h3>{title}</h3><p>{text}</p><a className="project-link" href={view} target="_blank" rel="noreferrer">View project <FaArrowUpRightFromSquare/></a></div>
</article>;
export default TempWorkCard;
