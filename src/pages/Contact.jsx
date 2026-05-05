import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Clock, PlayCircle } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import { useLanguage } from '../context/LanguageContext';
import './Contact.css';

const Contact = () => {
    const { language } = useLanguage();
    const [searchParams] = useSearchParams();
    const type = searchParams.get('type') || 'concert';

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const inquiryContext = {
        concert: language === 'en'
            ? 'You are sending an inquiry about a live performance.'
            : 'Estás enviando una consulta sobre una actuación en vivo.',
        commission: language === 'en'
            ? 'You are reaching out about a commission or film score.'
            : 'Estás escribiendo sobre un encargo o música para cine.',
        private: language === 'en'
            ? 'You are asking about a private event or wedding.'
            : 'Estás preguntando por un evento privado o una boda.',
        sacred: language === 'en'
            ? 'You are asking about sacred music or a church service.'
            : 'Estás preguntando por música sacra o un servicio litúrgico.',
        conducting: language === 'en'
            ? 'You are inquiring about conducting.'
            : 'Estás consultando sobre dirección orquestal.',
        other: language === 'en'
            ? 'Tell me more below — I read every message.'
            : 'Cuéntame más abajo — leo cada mensaje.',
    };

    const contextLine = inquiryContext[type] ?? inquiryContext.other;

    const faqs = [
        {
            q: language === 'en' ? 'How far in advance should I book?' : '¿Con cuánta antelación debo reservar?',
            a: language === 'en' ? 'For weddings and private events, 6-12 months is recommended. For concerts, 12-18 months.' : 'Para bodas y eventos privados, se recomienda 6-12 meses. Para conciertos, 12-18 meses.'
        },
        {
            q: language === 'en' ? 'Do you travel for performances?' : '¿Viaja para actuaciones?',
            a: language === 'en' ? 'Yes, Ramon performs internationally. Travel expenses are included in the contract.' : 'Sí, Ramon actúa internacionalmente. Los gastos de viaje se incluyen en el contrato.'
        }
    ];

    return (
        <div className="contact-page">
            <div className="contact-header">
                <div className="container">
                    <h1>{language === 'en' ? 'Contact & Booking' : 'Contacto y Contrataciones'}</h1>
                    <p className="contact-header-lede">
                        {language === 'en'
                            ? 'Write a note — expect a thoughtful reply within a day. Share dates, city, and what you hope the audience will feel.'
                            : 'Escríbeme — tendrás una respuesta considerada en un día. Comparte fechas, ciudad y qué esperas que sienta el público.'}
                    </p>
                </div>
            </div>

            <div className="container contact-content">
                <div className="contact-grid">
                    <div className="contact-info">
                        <figure className="contact-portrait">
                            <img
                                src="/images/ramon/ramon-portrait-ny.jpg"
                                alt={language === 'en' ? 'Portrait of Ramon Catalan' : 'Retrato de Ramon Catalan'}
                                loading="lazy"
                            />
                        </figure>

                        <div className="info-card">
                            <h3>{language === 'en' ? 'Direct Contact' : 'Contacto Directo'}</h3>
                            <div className="info-item">
                                <Mail className="icon" size={20} />
                                <a href="mailto:ramoncatalan08@gmail.com">ramoncatalan08@gmail.com</a>
                            </div>
                            <div className="info-item">
                                <MapPin className="icon" size={20} />
                                <span>New York, NY (Available Worldwide)</span>
                            </div>
                            <div className="info-item">
                                <Clock className="icon" size={20} />
                                <span>{language === 'en' ? 'Response within 24 hours' : 'Respuesta en 24 horas'}</span>
                            </div>
                            <div className="info-item">
                                <PlayCircle className="icon" size={20} />
                                <a
                                    href="https://www.youtube.com/@Catalan1975"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {language === 'en' ? 'Watch on YouTube' : 'Ver en YouTube'}
                                </a>
                            </div>
                        </div>

                        <div className="faq-section">
                            <h3>{language === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes'}</h3>
                            <div className="faq-list">
                                {faqs.map((faq, index) => (
                                    <details key={index} className="faq-details">
                                        <summary>{faq.q}</summary>
                                        <p>{faq.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="booking-section">
                        <p className="contact-context-line" role="status">
                            {contextLine}{' '}
                            <span className="contact-context-hint">
                                {language === 'en'
                                    ? 'Change the inquiry type below if your plans shift.'
                                    : 'Cambia el tipo de consulta abajo si tus planes cambian.'}
                            </span>
                        </p>
                        <h2>{language === 'en' ? 'Send an inquiry' : 'Enviar una consulta'}</h2>
                        <p className="form-intro">
                            {language === 'en'
                                ? 'Share what you are imagining — venue, timeline, and repertoire if you know it. There is no wrong level of detail.'
                                : 'Cuéntame qué imaginas — sala, plazos y repertorio si ya lo tienes. No hay un nivel de detalle incorrecto.'}
                        </p>
                        <BookingForm defaultType={type} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
