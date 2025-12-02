import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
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
        { label: language === 'en' ? 'Media' : 'Multimedia', path: '/media' },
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
                </nav>

                <div className="header-actions">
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
