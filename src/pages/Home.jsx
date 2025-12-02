import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, ArrowRight, Music, Users, Church } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const Home = () => {
    const { language } = useLanguage();

    const credentials = [
        "Carnegie Hall",
        "Berlin Sinfonietta",
        "Steinway Artist",
        "Juilliard Trained"
    ];

    const services = [
        {
            icon: <Music size={40} />,
            title: language === 'en' ? 'Concerts' : 'Conciertos',
            desc: language === 'en' ? 'Classical piano recitals and orchestral conducting.' : 'Recitales de piano clásico y dirección orquestal.',
            link: '/performances'
        },
        {
            icon: <Users size={40} />,
            title: language === 'en' ? 'Private Events' : 'Eventos Privados',
            desc: language === 'en' ? 'Elegant music for weddings and corporate galas.' : 'Música elegante para bodas y galas corporativas.',
            link: '/contact?type=private'
        },
        {
            icon: <Church size={40} />,
            title: language === 'en' ? 'Sacred Music' : 'Música Sacra',
            desc: language === 'en' ? 'Organist and music direction for religious services.' : 'Organista y dirección musical para servicios religiosos.',
            link: '/contact?type=sacred'
        }
    ];

    const testimonials = [
        {
            quote: "You have a good feeling for music.",
            author: "Vincent La Selva",
            role: "The Juilliard School"
        },
        {
            quote: "Ramon Catalan is enthusiastic, dependable, well-prepared, and completely in command of his baton.",
            author: "Dr. James Niblock",
            role: "Emeritus Professor, Michigan State University"
        }
    ];

    return (
        <div className="home-page">
            <SEO />
            <Hero />

            {/* Credentials Strip */}
            <div className="credentials-strip">
                <div className="container strip-content">
                    {credentials.map((cred, index) => (
                        <span key={index} className="credential-item">{cred}</span>
                    ))}
                </div>
            </div>

            {/* Authority Quote */}
            <section className="section quote-section">
                <div className="container">
                    <blockquote className="main-quote">
                        "{testimonials[0].quote}"
                        <cite>— {testimonials[0].author}, <strong>{testimonials[0].role}</strong></cite>
                    </blockquote>
                </div>
            </section>

            {/* Services Overview */}
            <section className="section services-section">
                <div className="container">
                    <h2 className="section-title">{language === 'en' ? 'Artistry & Services' : 'Arte y Servicios'}</h2>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div key={index} className="service-card">
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                                <Link to={service.link} className="text-link">
                                    {language === 'en' ? 'Learn More' : 'Más Información'} <ArrowRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Upcoming Performances Preview */}
            <section className="section events-preview">
                <div className="container">
                    <h2 className="section-title">{language === 'en' ? 'Upcoming Performances' : 'Próximos Conciertos'}</h2>
                    <div className="events-list">
                        {/* Mock Events */}
                        <div className="event-item">
                            <div className="event-date">
                                <span className="month">DEC</span>
                                <span className="day">15</span>
                            </div>
                            <div className="event-details">
                                <h3>Christmas Concert</h3>
                                <p>St. Patrick's Cathedral, New York</p>
                            </div>
                            <Link to="/performances" className="btn btn-small">
                                {language === 'en' ? 'Details' : 'Detalles'}
                            </Link>
                        </div>
                        <div className="event-item">
                            <div className="event-date">
                                <span className="month">JAN</span>
                                <span className="day">22</span>
                            </div>
                            <div className="event-details">
                                <h3>Piano Recital: Chopin & Liszt</h3>
                                <p>Steinway Hall, New York</p>
                            </div>
                            <Link to="/performances" className="btn btn-small">
                                {language === 'en' ? 'Details' : 'Detalles'}
                            </Link>
                        </div>
                    </div>
                    <div className="center-btn">
                        <Link to="/performances" className="btn btn-outline-dark">
                            {language === 'en' ? 'View Full Calendar' : 'Ver Calendario Completo'}
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <h2>{language === 'en' ? 'Book Ramon for Your Event' : 'Contrata a Ramon para tu Evento'}</h2>
                    <p>{language === 'en' ? 'Elevate your special occasion with world-class piano music.' : 'Eleva tu ocasión especial con música de piano de clase mundial.'}</p>
                    <Link to="/contact" className="btn btn-primary">
                        {language === 'en' ? 'Inquire Availability' : 'Consultar Disponibilidad'}
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
