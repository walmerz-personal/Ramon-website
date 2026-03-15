import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Music, Film, Mic2, Users, Church, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Services.css';

const Services = () => {
    const { language } = useLanguage();

    useEffect(() => {
        if (window.location.hash === '#commissions') {
            const el = document.getElementById('commissions');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo(0, 0);
        }
    }, []);

    const commissionOffers = [
        {
            icon: <Music size={40} />,
            title: language === 'en' ? 'Original composition' : 'Composición original',
            desc: language === 'en'
                ? 'Custom pieces for film, documentary, or media. From themes to full scores, tailored to your project.'
                : 'Piezas a medida para cine, documental o medios. Desde temas hasta bandas sonoras completas, adaptadas a tu proyecto.'
        },
        {
            icon: <Film size={40} />,
            title: language === 'en' ? 'Scoring & recording' : 'Partituras y grabación',
            desc: language === 'en'
                ? 'Piano and orchestral scoring, studio recording, and production support for film and events.'
                : 'Partituras para piano y orquesta, grabación en estudio y apoyo de producción para cine y eventos.'
        },
        {
            icon: <Mic2 size={40} />,
            title: language === 'en' ? 'Live for film & events' : 'En vivo para cine y eventos',
            desc: language === 'en'
                ? 'Live piano or conducting for film premieres, screenings, and special events.'
                : 'Piano o dirección en vivo para estrenos de cine, proyecciones y eventos especiales.'
        }
    ];

    const commissionProcessSteps = language === 'en'
        ? ['Tell me about your project', 'We discuss vision and scope', 'I send a proposal and timeline']
        : ['Cuéntame sobre tu proyecto', 'Hablamos de visión y alcance', 'Envío una propuesta y plazos'];

    const services = [
        {
            id: 'live',
            icon: <Music size={48} />,
            title: language === 'en' ? 'Live performances' : 'Actuaciones en vivo',
            desc: language === 'en'
                ? 'Solo piano recitals featuring classical repertoire and original compositions. Available for concert halls, festivals, and cultural events. For concert organizers.'
                : 'Recitales de piano solo con repertorio clásico y composiciones originales. Disponible para salas de conciertos, festivales y eventos culturales. Para organizadores de conciertos.',
            link: '/contact?type=concert'
        },
        {
            id: 'commissions',
            icon: <Film size={48} />,
            title: language === 'en' ? 'Commissions (film & media)' : 'Encargos (cine y medios)',
            desc: language === 'en'
                ? 'Original composition, scoring, and recording for film, documentary, and media. For filmmakers and commissioners. Custom scores and live performance for screenings.'
                : 'Composición original, partituras y grabación para cine, documental y medios. Para cineastas y comitentes. Bandas sonoras a medida y actuación en vivo para proyecciones.',
            link: '/services#commissions'
        },
        {
            id: 'conducting',
            icon: <Mic2 size={48} />,
            title: language === 'en' ? 'Conducting' : 'Dirección Orquestal',
            desc: language === 'en'
                ? 'Professional orchestral conducting for symphonic works, operas, and musicals. Guest conducting opportunities and masterclasses.'
                : 'Dirección orquestal profesional para obras sinfónicas, óperas y musicales. Oportunidades de dirección invitada y clases magistrales.',
            link: '/contact?type=conducting'
        },
        {
            id: 'sacred',
            icon: <Church size={48} />,
            title: language === 'en' ? 'Sacred music' : 'Música sacra',
            desc: language === 'en'
                ? 'Expert organist and music director for church services, masses, weddings, and funerals. Over 25 years of experience in liturgical music.'
                : 'Organista experto y director musical para servicios religiosos, misas, bodas y funerales. Más de 25 años de experiencia en música litúrgica.',
            link: '/contact?type=sacred'
        },
        {
            id: 'private',
            icon: <Users size={48} />,
            title: language === 'en' ? 'Private events & weddings' : 'Eventos privados y bodas',
            desc: language === 'en'
                ? 'Elegant background music or featured performances for weddings, corporate galas, and private parties. Customized repertoire to suit your event.'
                : 'Música de fondo elegante o actuaciones destacadas para bodas, galas corporativas y fiestas privadas. Repertorio personalizado para su evento.',
            link: '/contact?type=private'
        }
    ];

    return (
        <div className="services-page">
            <div className="services-header">
                <div className="container">
                    <h1>{language === 'en' ? 'Services' : 'Servicios'}</h1>
                    <p>{language === 'en' ? 'Professional Musical Services' : 'Servicios Musicales Profesionales'}</p>
                </div>
            </div>

            <div className="container services-content">
                <div className="services-list">
                    {services.map((service, index) => (
                        <div key={service.id} className={`service-item ${index % 2 !== 0 ? 'reverse' : ''}`}>
                            <div className="service-icon-wrapper">
                                {service.icon}
                            </div>
                            <div className="service-info">
                                <h2>{service.title}</h2>
                                <p>{service.desc}</p>
                                <Link to={service.link} className="btn btn-outline-dark">
                                    {language === 'en' ? 'Inquire Availability' : 'Consultar Disponibilidad'} <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <section id="commissions" className="services-commissions-section">
                    <h2 className="commissions-h2">{language === 'en' ? 'What I offer' : 'Qué ofrezco'}</h2>
                    <div className="offers-grid">
                        {commissionOffers.map((item, index) => (
                            <div key={index} className="offer-card">
                                <div className="offer-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="commissions-process">
                        <h2 className="commissions-h2">{language === 'en' ? 'How it works' : 'Cómo funciona'}</h2>
                        <ol className="process-list">
                            {commissionProcessSteps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </div>

                    <div className="commissions-cta">
                        <p>{language === 'en' ? 'Ready to discuss your project?' : '¿Listo para hablar de tu proyecto?'}</p>
                        <Link to="/contact?type=commission" className="btn btn-commissions">
                            {language === 'en' ? 'Get in touch' : 'Contactar'} <ArrowRight size={18} />
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Services;
