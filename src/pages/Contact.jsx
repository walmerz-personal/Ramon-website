import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Clock } from 'lucide-react';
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
                    <p>{language === 'en' ? 'Book a live performance or commission original work for film and media. For concert organizers and filmmakers.' : 'Reserva una actuación en vivo o encarga una obra original para cine y medios. Para organizadores de conciertos y cineastas.'}</p>
                </div>
            </div>

            <div className="container contact-content">
                <div className="contact-grid">
                    <div className="contact-info">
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
                        </div>

                        <div className="faq-section">
                            <h3>{language === 'en' ? 'Frequently Asked Questions' : 'Preguntas Frecuentes'}</h3>
                            <div className="faq-list">
                                {faqs.map((faq, index) => (
                                    <div key={index} className="faq-item">
                                        <h4>{faq.q}</h4>
                                        <p>{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="booking-section">
                        <h2>{language === 'en' ? 'Send an inquiry' : 'Enviar una consulta'}</h2>
                        <p className="form-intro">
                            {language === 'en'
                                ? 'Tell me about your event or project — concert, commission, or collaboration.'
                                : 'Cuéntame sobre tu evento o proyecto — concierto, encargo o colaboración.'}
                        </p>
                        <BookingForm defaultType={type} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
