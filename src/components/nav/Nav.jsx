import React, { useState } from 'react'
import './nav.css'
import { AiOutlineHome, AiOutlineUser } from 'react-icons/ai'
import { BiBook, BiMessageSquareDetail, BiCodeAlt } from 'react-icons/bi'
import { BsPatchCheck } from 'react-icons/bs' 

const Nav = ({ theme, setTheme, lang, setLang }) => {
  const [activeNav, setActiveNav] = useState('#')
  const isDark = theme === 'dark'

  // ألوان الأزرار حسب الثيم
  const btnBg = isDark ? '#1a1a1a' : '#ffffff'
  const btnColor = isDark ? '#ffffff' : '#111111'
  const btnBorder = isDark ? '#333333' : '#e5e5e5'
  const btnShadow = isDark ? '0 2px 10px rgba(0,0,0,0.4)' : '0 2px 10px rgba(0,0,0,0.06)'

  return (
    <>
      <div style={{
        position: 'fixed', top: 15, left: 15, zIndex: 100,
        display: 'flex', gap: 8, alignItems: 'center'
      }}>
        {/* زر القمر / الشمس */}
        <button
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          style={{
            width: 46, height: 46, borderRadius: '50%',
            background: btnBg, color: btnColor,
            border: `1.5px solid ${btnBorder}`, cursor: 'pointer',
            fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: btnShadow, transition: '0.3s'
          }}
        >
          {isDark ? '🌙' : '☀️'}
        </button>

        {/* زر اللغة */}
        <button
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          style={{
            height: 46, minWidth: 92, padding: '0 20px', borderRadius: 30,
            background: btnBg, color: btnColor,
            border: `1.5px solid ${btnBorder}`, cursor: 'pointer',
            fontSize: 16, fontWeight: '700', fontFamily: 'Tahoma',
            boxShadow: btnShadow, transition: '0.3s'
          }}
        >
          {lang === 'en' ? 'AR' : 'EN'}
        </button>
      </div>

      <nav>
        <a href="#" onClick={() => setActiveNav('#')} className={activeNav === '#' ? 'active' : ''}><AiOutlineHome /></a>
        <a href="#about" onClick={() => setActiveNav('#about')} className={activeNav === '#about' ? 'active' : ''}><AiOutlineUser /></a>
        <a href="#projects" onClick={() => setActiveNav('#projects')} className={activeNav === '#projects' ? 'active' : ''}><BiCodeAlt /></a>
        <a href="#skills" onClick={() => setActiveNav('#skills')} className={activeNav === '#skills' ? 'active' : ''}><BsPatchCheck /></a>
        <a href="#contact" onClick={() => setActiveNav('#contact')} className={activeNav === '#contact' ? 'active' : ''}><BiMessageSquareDetail /></a>
      </nav>
    </>
  )
}

export default Nav