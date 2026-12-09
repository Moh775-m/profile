import { useState, useEffect } from 'react'

import Home from './components/home/Home'
import Nav from './components/nav/Nav'
import Services from './components/services/Services'
import Skills from './components/skills/Skills'
import About from './components/about/About'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import Projects from './components/Projects'
import { translations } from './lang'

import './App.css'

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('mohsen_theme') || 'dark')
  const [lang, setLang] = useState(() => localStorage.getItem('mohsen_lang') || 'en')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('mohsen_theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('mohsen_lang', lang)
    document.documentElement.setAttribute('lang', lang)

  }, [lang])

  const t = translations[lang]

  return (
    <>
     <Home t={t} lang={lang} />
     <About t={t} />
     <Skills t={t} />
     <Projects t={t} lang={lang} />
     <Services t={t} />
     <Contact t={t} />
     <Footer t={t} />
     <Nav theme={theme} setTheme={setTheme} lang={lang} setLang={setLang} />
     </>
  )
}

export default App