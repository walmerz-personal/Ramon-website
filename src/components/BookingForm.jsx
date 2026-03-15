import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './BookingForm.css';

const FORM_NAME = 'inquiry';

const BookingForm = ({ defaultType = 'concert' }) => {
    const { language } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        eventType: defaultType,
        date: '',
        venue: '',
        message: '',
        'bot-field': ''
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const body = new URLSearchParams({
            'form-name': FORM_NAME,
            name: formData.name,
            email: formData.email,
            eventType: formData.eventType,
            date: formData.date,
            venue: formData.venue,
            message: formData.message,
            'bot-field': formData['bot-field']
        }).toString();
        try {
            const res = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body
            });
            if (!res.ok) throw new Error('Submit failed');
            alert(language === 'en' ? 'Thank you for your inquiry!' : '¡Gracias por su consulta!');
            setFormData({
                name: '',
                email: '',
                eventType: defaultType,
                date: '',
                venue: '',
                message: '',
                'bot-field': ''
            });
        } catch {
            alert(
                language === 'en'
                    ? 'Something went wrong. Please try again or email ramoncatalan08@gmail.com.'
                    : 'Algo salió mal. Por favor intente de nuevo o escriba a ramoncatalan08@gmail.com.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const labels = {
        name: language === 'en' ? 'Name / Organization' : 'Nombre / Organización',
        email: language === 'en' ? 'Email Address' : 'Correo Electrónico',
        eventType: language === 'en' ? 'Inquiry type' : 'Tipo de consulta',
        date: language === 'en' ? 'Event or project date' : 'Fecha del evento o proyecto',
        venue: language === 'en' ? 'Venue / Location / Project' : 'Lugar / Ubicación / Proyecto',
        message: language === 'en' ? 'Message / Details' : 'Mensaje / Detalles',
        submit: language === 'en' ? 'Send inquiry' : 'Enviar consulta'
    };

    const eventTypes = [
        { value: 'concert', label: language === 'en' ? 'Live performance (concert)' : 'Actuación en vivo (concierto)' },
        { value: 'commission', label: language === 'en' ? 'Commission (film / media / composition)' : 'Encargo (cine / medios / composición)' },
        { value: 'private', label: language === 'en' ? 'Private event (wedding / corporate)' : 'Evento privado (boda / corporativo)' },
        { value: 'sacred', label: language === 'en' ? 'Sacred music / Church service' : 'Música sacra / Servicio religioso' },
        { value: 'conducting', label: language === 'en' ? 'Conducting' : 'Dirección orquestal' },
        { value: 'other', label: language === 'en' ? 'Other' : 'Otro' }
    ];

    return (
        <form
            className="booking-form"
            name={FORM_NAME}
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
        >
            <input type="hidden" name="form-name" value={FORM_NAME} />
            <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                <label htmlFor="bot-field">Leave this blank</label>
                <input
                    id="bot-field"
                    type="text"
                    name="bot-field"
                    value={formData['bot-field']}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>
            <div className="form-group">
                <label htmlFor="name">{labels.name}</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">{labels.email}</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="eventType">{labels.eventType}</label>
                    <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                    >
                        {eventTypes.map(type => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="date">{labels.date}</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="venue">{labels.venue}</label>
                <input
                    type="text"
                    id="venue"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="message">{labels.message}</label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    required
                ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
                {labels.submit}
            </button>
        </form>
    );
};

export default BookingForm;
