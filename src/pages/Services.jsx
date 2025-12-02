import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Music, Users, Church, Mic2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Services.css';

const Services = () => {
    const { language } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const services = [
        {
            id: 'concerts',
            icon: <Music size={48} />,
            title: language === 'en' ? 'Concert Performance' : 'Conciertos',
            desc: language === 'en'
                ? 'Solo piano recitals featuring classical repertoire (Chopin, Liszt, Rachmaninoff) and original compositions. Available for concert halls, festivals, and cultural events.'
                : 'Recitales de piano solo con repertorio clásico (Chopin, Liszt, Rachmaninoff) y composiciones originales. Disponible para salas de conciertos, festivales y eventos culturales.',
            link: '/contact?type=concert'
        },
        {
            id: 'private',
            icon: <Users size={48} />,
            title: language === 'en' ? 'Private Events & Weddings' : 'Eventos Privados y Bodas',
            desc: language === 'en'
                ? 'Elegant background music or featured performances for weddings, corporate galas, and private parties. Customized repertoire to suit the atmosphere of your event.'
                : 'Música de fondo elegante o actuaciones destacadas para bodas, galas corporativas y fiestas privadas. Repertorio personalizado para adaptarse a la atmósfera de su evento.',
            link: '/contact?type=private'
        },
        {
            id: 'sacred',
            icon: <Church size={48} />,
            title: language === 'en' ? 'Sacred Music' : 'Música Sacra',
            desc: language === 'en'
                ? 'Expert organist and music director for church services, masses, weddings, and funerals. Over 25 years of experience in liturgical music.'
                : 'Organista experto y director musical para servicios religiosos, misas, bodas y funerales. Más de 25 años de experiencia en música litúrgica.',
            link: '/contact?type=sacred'
        },
        {
            id: 'conducting',
            icon: <Mic2 size={48} />,
            title: language === 'en' ? 'Conducting' : 'Dirección Orquestal',
            desc: language === 'en'
                ? 'Professional orchestral conducting for symphonic works, operas, and musicals. Guest conducting opportunities and masterclasses.'
                : 'Dirección orquestal profesional para obras sinfónicas, óperas y musicales. Oportunidades de dirección invitada y clases magistrales.',
            link: '/contact?type=conducting'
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
            </div>
        </div>
    );
};

export default Services;
