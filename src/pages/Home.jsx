import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Music, Film } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const Home = () => {
    const { language } = useLanguage();

    const credentials = [
        "Carnegie Hall",
        "Berlin Sinfonietta",
        "Steinway Member",
        "Juilliard Trained"
    ];

    const services = [
        {
            icon: <Music size={40} />,
            title: language === 'en' ? 'Live performances' : 'Actuaciones en vivo',
            desc: language === 'en'
                ? 'For concert organizers: piano recitals, orchestral conducting, and featured performances at halls and festivals.'
                : 'Para organizadores de conciertos: recitales de piano, dirección orquestal y actuaciones en salas y festivales.',
            link: '/performances'
        },
        {
            icon: <Film size={40} />,
            title: language === 'en' ? 'Commissions' : 'Encargos',
            desc: language === 'en'
                ? 'For filmmakers and commissioners: original scores, custom composition, recording, and live performance for film and media.'
                : 'Para cineastas y comitentes: bandas sonoras originales, composición a medida, grabación y actuación en vivo para cine y medios.',
            link: '/services#commissions'
        }
    ];

    const soundBlurb = language === 'en'
        ? 'Charming melancholic melodies at the heart of every piece — a blend of South America\'s folkloric roots with romantic and modern soundscapes. It\'s the melodies that set this music apart.'
        : 'Melodías melancólicas y encantadoras en el centro de cada obra — una mezcla de raíces folclóricas sudamericanas con paisajes sonoros románticos y modernos. Son las melodías lo que distingue esta música.';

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

            {/* Sound / Music blurb */}
            <section className="section sound-section">
                <div className="container">
                    <h2 className="section-title">{language === 'en' ? 'The sound' : 'El sonido'}</h2>
                    <p className="sound-blurb">{soundBlurb}</p>
                </div>
            </section>

            {/* Authority Quote */}
            <section className="section quote-section">
                <div className="container">
                    <blockquote className="main-quote">
                        "{testimonials[0].quote}"
                        <cite>— {testimonials[0].author}, <strong>{testimonials[0].role}</strong></cite>
                    </blockquote>
                </div>
            </section>

            {/* Services Overview: Live + Commissions */}
            <section className="section services-section">
                <div className="container">
                    <h2 className="section-title">{language === 'en' ? 'Work with Ramon' : 'Trabajar con Ramon'}</h2>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div key={index} className="service-card">
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                                <Link to={service.link} className="text-link">
                                    {language === 'en' ? 'Learn more' : 'Más información'} <ArrowRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section: two CTAs */}
            <section className="section cta-section">
                <div className="container">
                    <h2>{language === 'en' ? 'Book a performance or commission work' : 'Reserva una actuación o encarga una obra'}</h2>
                    <p>{language === 'en' ? 'For concert organizers and filmmakers — get in touch to discuss your project.' : 'Para organizadores de conciertos y cineastas — contacta para hablar de tu proyecto.'}</p>
                    <div className="cta-actions">
                        <Link to="/contact?type=concert" className="btn btn-primary">
                            {language === 'en' ? 'Book a performance' : 'Reservar actuación'}
                        </Link>
                        <Link to="/services#commissions" className="btn btn-outline-light">
                            {language === 'en' ? 'Commission work' : 'Encargar obra'} <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
