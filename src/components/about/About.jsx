import React from 'react';
import './about.css';
import me from '../../assets/me.jpg';
import { FaAward } from "react-icons/fa";
import { FiUsers } from 'react-icons/fi';
import { VscFolderLibrary } from 'react-icons/vsc';

function About({ t }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section className="about" id="about">
      <div className="top_section">
        <h5>{t?.about_sub || 'About Me'}</h5>
        <h2>{t?.about_title || 'Get To Know'}</h2>
      </div>
      <div className="container about_container">
        <div className="about_me"><div className="about_me_image"><img src={me} alt="me" /></div></div>
        <div className="about_content">
          <div className="about_cards">
            <div className="about_card" onClick={() => scrollToSection('skills')} style={{cursor: 'pointer'}} title="Go to Skills">
              <FaAward className='about_icon' /><h5>{t?.about_exp || 'Experience'}</h5><small>{t?.about_exp_small || 'Recent graduate'}</small>
            </div>
            <div className="about_card" onClick={() => scrollToSection('contact')} style={{cursor: 'pointer'}} title="Go to Contact">
              <FiUsers className='about_icon' /><h5>{t?.about_clients || 'Clients'}</h5><small>{t?.about_clients_small || 'no one'}</small>
            </div>
            <div className="about_card" onClick={() => scrollToSection('projects')} style={{cursor: 'pointer'}} title="Go to projects">
              <VscFolderLibrary className='about_icon' /><h5>{t?.about_projects || 'Projects'}</h5><small>{t?.about_projects_small || '5 Completed'}</small>
            </div>
          </div>
          <p>{t?.about_desc}</p>
          <a href="#contact" className='btn btn-primary'>{t?.about_btn || "Let's Talk"}</a>
        </div>
      </div>
    </section>
  );
}
export default About;