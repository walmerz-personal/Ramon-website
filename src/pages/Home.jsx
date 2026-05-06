import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Music, Film } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import MediaFeature from '../components/MediaFeature';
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
            title: language === 'en' ? 'News and Events' : 'Noticias y Eventos',
            desc: language === 'en'
                ? 'Upcoming concerts, recent news, and featured performances at halls, cathedrals, and festivals worldwide.'
                : 'Próximos conciertos, noticias recientes y actuaciones destacadas en salas, catedrales y festivales de todo el mundo.',
            link: '/news-and-events'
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

            {/* Featured composition & portrait */}
            <section className="section featured-media-section">
                <div className="container">
                    <h2 className="section-title">{language === 'en' ? 'Featured composition' : 'Composición destacada'}</h2>
                    <MediaFeature
                        videoId="oSRT9QhhB5Y"
                        photo="/images/ramon/ramon-argerich.jpg"
                        photoAlt={language === 'en'
                            ? 'Ramon Catalan with pianist Martha Argerich'
                            : 'Ramon Catalan con la pianista Martha Argerich'}
                        caption={language === 'en'
                            ? 'Ramon Catalan with Martha Argerich'
                            : 'Ramon Catalan con Martha Argerich'}
                        watchLabel={language === 'en' ? 'Watch more on YouTube' : 'Ver más en YouTube'}
                    />
                </div>
            </section>

            {/* Authority Quote */}
            <section className="section quote-section">
                <div className="container">
                    <blockquote className="main-quote" lang="en">
                        <span className="main-quote__mark" aria-hidden="true">{'\u201C'}</span>
                        {testimonials[0].quote}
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
                                    {language === 'en' ? 'Learn more' : 'Más información'}{' '}
                                    <ArrowRight className="text-link__arrow" size={16} aria-hidden />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section: two CTAs */}
            <section className="section cta-section">
                <div className="container">
                    <h2>{language === 'en' ? 'Let’s find the right fit for your program' : 'Encontremos la opción adecuada para tu programación'}</h2>
                    <p>
                        {language === 'en'
                            ? 'Most presenters start with a live performance. If you are scoring a film or need a custom piece, we can take that path next.'
                            : 'La mayoría de los programadores empieza con una actuación en vivo. Si buscas música para cine o una pieza a medida, seguimos por ahí.'}
                    </p>
                    <div className="cta-actions">
                        <Link to="/contact?type=concert" className="btn btn-primary">
                            {language === 'en' ? 'Book a performance' : 'Reservar actuación'}
                        </Link>
                        <Link to="/services#commissions" className="btn-cta-secondary cta-section__secondary">
                            {language === 'en' ? 'Film or media commission' : 'Encargo cine o medios'}{' '}
                            <ArrowRight className="text-link__arrow" size={16} aria-hidden />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
