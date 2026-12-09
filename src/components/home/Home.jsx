import React from "react";
import me from '../../assets/me.jpg'
import './home.css'
import CV from '../../assets/CV.pdf'
import Socials from './Socials'

function Home({ t }) {
  return (
    <div className="home">
      <div className="container home_container">
        <div className="home_content">
          <h4>{t?.home_hello || "Hello I'm"}</h4>
          <h1>{t?.home_name || 'Mohsen Al.mashjari'}</h1>
          <h4 className="text-light">{t?.home_role || 'Frontend Developer'}</h4>
          <div className="btns">
            <a href={CV} className="btn" download>
              {t?.home_cv || 'Download My CV'}
            </a>
            <a href="#contact" className="btn btn-primary">
              {t?.home_talk || "Let's talk"}
            </a>
          </div>
        </div>
        <div className="home_right">
          <div className="me">
            <img src={me} alt="Mohsen Al.mashjari" />
          </div>
          <Socials />
        </div>
      </div>
    </div>
  );
}
export default Home;