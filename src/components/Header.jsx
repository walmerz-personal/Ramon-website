import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Header.css';

const Header = () => {
    const { language, toggleLanguage } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navItems = [
        { label: language === 'en' ? 'Home' : 'Inicio', path: '/' },
        { label: language === 'en' ? 'About' : 'Biografía', path: '/about' },
        { label: language === 'en' ? 'Performances' : 'Conciertos', path: '/performances' },
        { label: language === 'en' ? 'Services' : 'Servicios', path: '/services' },
        { label: language === 'en' ? 'Contact' : 'Contacto', path: '/contact' },
    ];

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    Ramon Catalan
                </Link>

                <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                    <ul className="nav-list">
                        {navItems.map((item) => (
                            <li key={item.path} className="nav-item">
                                <Link to={item.path} className="nav-link" onClick={() => setIsMenuOpen(false)}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="nav-social">
                        <a href="https://www.facebook.com/profile.php?id=100063706984794" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="https://www.instagram.com/ramoncatalan75/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="https://www.linkedin.com/in/ramon-catalan-7a9192154/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        <a href="https://www.youtube.com/@Catalan1975" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={20} /></a>
                    </div>
                </nav>

                <div className="header-actions">
                    <div className="header-social">
                        <a href="https://www.facebook.com/profile.php?id=100063706984794" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="https://www.instagram.com/ramoncatalan75/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="https://www.linkedin.com/in/ramon-catalan-7a9192154/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        <a href="https://www.youtube.com/@Catalan1975" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={20} /></a>
                    </div>
                    <button className="lang-toggle" onClick={toggleLanguage}>
                        {language === 'en' ? 'ES' : 'EN'}
                    </button>
                    <button className="mobile-menu-btn" onClick={toggleMenu}>
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
