import React from 'react';
import './Projects.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const BASE = import.meta.env.BASE_URL;

const projectsData = [
  {
    id: 5,
    title: "MOHSEN Store - متجر محسن",
    desc: "متجر إلكتروني: عرض منتجات، سلة تسوق، طلبات، دفع عند الاستلام أو دفع مقدم عبر بنك أمجاد والكريمي مع رفع سند الدفع، ولوحة تحكم للمدير لإضافة وتعديل وحذف المنتجات ورفع الصور مباشرة من الجوال.",
    desc_en: "A complete luxury e-commerce store: products, cart, orders, cash on delivery or prepaid via Amjad Bank and Al Kuraimi with receipt upload, and an admin dashboard to add, edit and delete products and upload images directly from phone.",
    tech: ["React.js", "Laravel", "Railway", "Vercel", "ImgBB API"],
    live: "https://my-store-three-puce.vercel.app/",
    github: "https://github.com/moh775-m/my-store",
    featured: true,
    image: `${BASE}store.jpeg`
  },
  {
    id: 3,
    title: "صيدليات حضرموت",
    desc: "منصة للبحث عن الأدوية والصيدليات المتاحة في حضرموت مع تحديد الموقع والتواصل المباشر.",
    desc_en: "A platform to search for medicines and available pharmacies in Hadhramout with location and direct contact.",
    tech: ["React.js", "Supabase", "Leaflet Map"],
    live: "https://saydaliyat-hadhramout.vercel.app/",
    github: "https://github.com/moh775-m/saydaliyat-hadhramout",
    featured: true,
    image: `${BASE}say.jpeg`
  },
  {
    id: 1, title: "JAHIZ Platform",
    desc: "منصة لعرض بعض الخدمات في حضرموت",
    desc_en: "A platform to showcase some services in Hadhramout",
    tech: ["React.js", "Supabase", "Tailwind"],
    live: "https://moh775-m.github.io/services-platfom/",
    github: "https://github.com/moh775-m/services-platfom",
    featured: true,
    image: `${BASE}jahiz.jpeg`
  },
  {
    id: 2, title: "Prayer Times App",
    desc: "تطبيق مواقيت الصلاة بدقة.",
    desc_en: "A prayer times app with accuracy.",
    tech: ["JavaScript", "API", "CSS3"],
    live: "https://moh775-m.github.io/prayer-timer/",
    github: "https://github.com/moh775-m/prayer-timer",
    featured: false,
    image: `${BASE}pray.jpeg`
  },
  {
    id: 4, title: "NOOR - نور المسلم",
    desc: "تطبيق إسلامي متكامل PWA",
    desc_en: "A complete Islamic PWA app",
    tech: ["React.js", "Vite PWA", "Tailwind CSS"],
    live: "https://moh775-m.github.io/noor/",
    github: "https://github.com/moh775-m/noor",
    featured: false,
    image: `${BASE}noor.jpeg`
  },
];

const Projects = ({ t, lang }) => {
  return (
    <section id="projects" className="projects-section">
      <h5 className="section-sub">{t?.projects_sub || 'My Recent Work'}</h5>
      <h2 className="section-title">{t?.projects_title || 'Projects'}</h2>

      <div className="projects-container">
        {projectsData.map((project) => (
          <article key={project.id} className={`project-card ${project.featured ? 'featured-card' : ''}`}>
            {project.featured && <span className="featured-badge">Featured</span>}
            
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} className="project-image" />
              <div className="project-image-overlay">
                <a href={project.live} target="_blank" rel="noreferrer">{t?.projects_view || 'View Live'}</a>
              </div>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{lang === 'ar' ? project.desc : (project.desc_en || project.desc)}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => <span key={i}>{t}</span>)}
              </div>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer" className="btn-live">
                  <FaExternalLinkAlt /> {t?.projects_live || 'Live Demo'}
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-github">
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;