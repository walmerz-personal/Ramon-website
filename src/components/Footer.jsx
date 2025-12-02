import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Music, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = () => {
    const { language } = useLanguage();

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    {/* Brand & Newsletter */}
                    <div className="footer-section brand-section">
                        <h3 className="footer-logo">Ramon Catalan</h3>
                        <p className="footer-tagline">
                            {language === 'en'
                                ? 'Pianist | Conductor | Composer'
                                : 'Pianista | Director | Compositor'}
                        </p>

                        <div className="newsletter-form">
                            <p className="newsletter-title">
                                {language === 'en' ? 'Join the mailing list' : 'Únete a la lista de correo'}
                            </p>
                            <form className="email-form" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder={language === 'en' ? 'Email Address' : 'Correo Electrónico'}
                                    required
                                />
                                <button type="submit">
                                    <Mail size={16} />
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="footer-section nav-section">
                        <h4>{language === 'en' ? 'Explore' : 'Explorar'}</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">{language === 'en' ? 'Biography' : 'Biografía'}</Link></li>
                            <li><Link to="/performances">{language === 'en' ? 'Concerts' : 'Conciertos'}</Link></li>
                            <li><Link to="/media">{language === 'en' ? 'Music & Video' : 'Música y Video'}</Link></li>
                            <li><Link to="/store">{language === 'en' ? 'Store' : 'Tienda'}</Link></li>
                        </ul>
                    </div>

                    {/* Booking */}
                    <div className="footer-section booking-section">
                        <h4>{language === 'en' ? 'Booking' : 'Contrataciones'}</h4>
                        <ul className="footer-links">
                            <li><Link to="/contact?type=concert">{language === 'en' ? 'Concert Venues' : 'Salas de Concierto'}</Link></li>
                            <li><Link to="/contact?type=private">{language === 'en' ? 'Private Events' : 'Eventos Privados'}</Link></li>
                            <li><Link to="/contact?type=sacred">{language === 'en' ? 'Sacred Music' : 'Música Sacra'}</Link></li>
                            <li><a href="/press-kit.zip" download>{language === 'en' ? 'Download EPK' : 'Descargar EPK'}</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="footer-section social-section">
                        <h4>{language === 'en' ? 'Follow' : 'Síguenos'}</h4>
                        <div className="social-icons">
                            <a href="https://facebook.com/ramoncatalanmusic" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="https://instagram.com/ramoncatalanmusic" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="https://youtube.com/@ramoncatalanmusic" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={20} /></a>
                            <a href="https://open.spotify.com/artist/ramoncatalan" target="_blank" rel="noopener noreferrer" aria-label="Spotify"><Music size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Ramon Catalan. {language === 'en' ? 'All rights reserved.' : 'Todos los derechos reservados.'}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
