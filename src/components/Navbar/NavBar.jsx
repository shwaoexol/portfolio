import React, { useState, useEffect, useContext } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import github from '../../assets/img/github-logo.svg';
import linkedin from '../../assets/img/in-logo.svg';
import './NavBar.css';
import { motion, AnimatePresence } from 'framer-motion';
import { useMusic } from '../../audio/MusicContext';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../../store/reposStore';



const navLinks = [
  { id: 1, key: 'home', href: 'home' },
  { id: 2, key: 'skills', href: 'skills' },
  { id: 3, key: 'projects', href: 'projects' },
  { id: 4, key: 'contact', href: 'contact' },
];



const NavBar = () => {

  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
 
  const { theme, setTheme } = useThemeStore()

  const { isPlaying, playMusic} = useMusic()

 
  const { t, i18n } = useTranslation()
  
  const changeLang = () => {
    const newLang = i18n.language == 'ru' ? 'en' : 'ru'
    i18n.changeLanguage(newLang)
  }

  const changeTheme = () => {
    setTheme(theme == 'dark' ? 'light' : 'dark')
  }

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(theme)
}, [theme])

  useEffect(() => {
  const onScroll = () => {
    setScrolled(window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll);
  return () => window.removeEventListener('scroll', onScroll);
}, []);
 

  return (
    <>
      <Navbar 
      expand="lg"
      className={`navbar-content ${scrolled ? 'scrolled' : ''}`}
      >
        <Container>
          <Navbar.Brand href="#home">Portfolio</Navbar.Brand>
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
          />
          <motion.button
            className="navbar-music"
            onClick={playMusic}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
           >
            { isPlaying ? '🎵' : '🎶' }
           </motion.button>
          <AnimatePresence>
            <Navbar.Collapse
                as={motion.div}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Nav className="me-auto">
                  {navLinks.map((link) => (
                    <motion.a
                      key={link.id}
                      href={`#${link.href}`}
                      onClick={() => {
                        setActiveLink(link.href);
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`nav-link ${
                        activeLink == link.href ? 'active' : ''
                      }`}
                    >
                      {t(`${link.key}`)}
                    </motion.a>
                  ))}
                </Nav>

                <div className="navbar-icons">
                  <motion.button
                    className="navbar-theme dark"
                    onClick={changeTheme}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                  >
                    {theme == 'dark' ? '☀️' : '🌙'}
                  </motion.button>
                  <motion.button
                    className="navbar-lang"
                    onClick={() => changeLang()}
                    whileHover={{ scale: 1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {i18n.language.toUpperCase()}
                  </motion.button>
                  <div className="navbar-social-icon">
                    <a href="https://github.com/shwaoexol"
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                      <img className="navbar-social-icon-github" src={github} alt="" />
                    </a>
                    <a href="https://linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                      <img className="navbar-social-icon-linkedin" src={linkedin} alt="" />
                    </a>
                  </div>
                </div>
            </Navbar.Collapse>
          </AnimatePresence>
        </Container>
      </Navbar>
    </>
  );
};

export default NavBar;

