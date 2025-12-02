import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './BookingForm.css';

const BookingForm = ({ defaultType = 'concert' }) => {
    const { language } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        eventType: defaultType,
        date: '',
        venue: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission (e.g., Netlify forms or API)
        console.log('Form submitted:', formData);
        alert(language === 'en' ? 'Thank you for your inquiry!' : '¡Gracias por su consulta!');
    };

    const labels = {
        name: language === 'en' ? 'Name / Organization' : 'Nombre / Organización',
        email: language === 'en' ? 'Email Address' : 'Correo Electrónico',
        eventType: language === 'en' ? 'Event Type' : 'Tipo de Evento',
        date: language === 'en' ? 'Event Date' : 'Fecha del Evento',
        venue: language === 'en' ? 'Venue / Location' : 'Lugar / Ubicación',
        message: language === 'en' ? 'Message / Details' : 'Mensaje / Detalles',
        submit: language === 'en' ? 'Send Inquiry' : 'Enviar Consulta'
    };

    const eventTypes = [
        { value: 'concert', label: language === 'en' ? 'Concert Performance' : 'Concierto' },
        { value: 'private', label: language === 'en' ? 'Private Event (Wedding/Corporate)' : 'Evento Privado (Boda/Corporativo)' },
        { value: 'sacred', label: language === 'en' ? 'Sacred Music / Church Service' : 'Música Sacra / Servicio Religioso' },
        { value: 'conducting', label: language === 'en' ? 'Conducting' : 'Dirección Orquestal' },
        { value: 'other', label: language === 'en' ? 'Other' : 'Otro' }
    ];

    return (
        <form className="booking-form" onSubmit={handleSubmit}>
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

            <button type="submit" className="submit-btn">{labels.submit}</button>
        </form>
    );
};

export default BookingForm;
