import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const MAILING_LIST_SCRIPT_URL = import.meta.env.VITE_MAILING_LIST_SCRIPT_URL || '';

const Footer = () => {
    const { language } = useLanguage();
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle | loading | success | error

    const currentYear = new Date().getFullYear();

    const handleMailingListSubmit = async (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        if (!MAILING_LIST_SCRIPT_URL) {
            setStatus('error');
            return;
        }
        setStatus('loading');
        try {
            await fetch(MAILING_LIST_SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({ email: email.trim() }),
            });
            // Form POST avoids CORS preflight; assume success if no throw
            setEmail('');
            setStatus('success');
        } catch {
            setStatus('error');
        }
    };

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
                            <form className="email-form" onSubmit={handleMailingListSubmit}>
                                <label className="sr-only" htmlFor="newsletter-email">
                                    {language === 'en' ? 'Email address for mailing list' : 'Correo electrónico para la lista'}
                                </label>
                                <input
                                    id="newsletter-email"
                                    type="email"
                                    placeholder={language === 'en' ? 'Email Address' : 'Correo Electrónico'}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={status === 'loading'}
                                    required
                                />
                                <button type="submit" disabled={status === 'loading'} aria-label={language === 'en' ? 'Subscribe' : 'Suscribirse'}>
                                    <Mail size={16} />
                                </button>
                            </form>
                            {status === 'success' && (
                                <p className="newsletter-message newsletter-success" role="status" aria-live="polite">
                                    {language === 'en' ? "You're on the list!" : '¡Estás en la lista!'}
                                </p>
                            )}
                            {status === 'error' && (
                                <p className="newsletter-message newsletter-error" role="alert">
                                    {!MAILING_LIST_SCRIPT_URL
                                        ? (language === 'en'
                                            ? 'The mailing list is not configured on this preview build.'
                                            : 'La lista de correo no está configurada en esta vista previa.')
                                        : (language === 'en'
                                            ? 'Something went wrong. Try again in a moment.'
                                            : 'Algo salió mal. Inténtalo de nuevo en un momento.')}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="footer-section nav-section">
                        <h4>{language === 'en' ? 'Explore' : 'Explorar'}</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">{language === 'en' ? 'Biography' : 'Biografía'}</Link></li>
                            <li><Link to="/news-and-events">{language === 'en' ? 'News and Events' : 'Noticias y Eventos'}</Link></li>
                            <li><Link to="/services">{language === 'en' ? 'Services' : 'Servicios'}</Link></li>
                        </ul>
                    </div>

                    {/* Booking & Commissions */}
                    <div className="footer-section booking-section">
                        <h4>{language === 'en' ? 'Booking & Commissions' : 'Contrataciones y Encargos'}</h4>
                        <ul className="footer-links">
                            <li className="footer-link-primary">
                                <Link to="/contact?type=concert">{language === 'en' ? 'Book a performance' : 'Reservar actuación'}</Link>
                            </li>
                            <li><Link to="/contact?type=commission">{language === 'en' ? 'Commission work' : 'Encargar obra'}</Link></li>
                            <li><Link to="/contact?type=private">{language === 'en' ? 'Private events' : 'Eventos privados'}</Link></li>
                            <li><a href="/press-kit.pdf" download>{language === 'en' ? 'Download EPK' : 'Descargar EPK'}</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="footer-section social-section">
                        <h4>{language === 'en' ? 'Follow' : 'Síguenos'}</h4>
                        <div className="social-icons">
                            <a href="https://www.facebook.com/profile.php?id=100063706984794" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="https://www.instagram.com/ramoncatalan75/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="https://www.youtube.com/@Catalan1975" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={20} /></a>
                            <a href="https://www.linkedin.com/in/ramoncatalan" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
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
