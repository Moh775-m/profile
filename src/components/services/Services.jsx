import React from "react";
import './services.css'
import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode } from "react-icons/fa";

function Services({ t }) {
  return (
    <section id='services'>
      <div className="top_section">
        <h5>{t?.services_sub || 'What I Offer'}</h5>
        <h2>{t?.services_title || 'Services'}</h2>
      </div>
      <div className="container container_services">
        <article className='card'>
          <MdDesignServices className='icon' />
          <h3>{t?.service1_title || 'Web Design'}</h3>
          <p className='text-light'>{t?.service1_desc}</p>
        </article>
        <article className='card'>
          <IoIosRocket className='icon' />
          <h3>{t?.service2_title || 'Web Development'}</h3>
          <p className='text-light'>{t?.service2_desc}</p>
        </article>
        <article className='card'>
          <FaCode className='icon' />
          <h3>{t?.service3_title || 'UI/UX Design'}</h3>
          <p className='text-light'>{t?.service3_desc}</p>
        </article>
      </div>
    </section>
  );
}
export default Services;