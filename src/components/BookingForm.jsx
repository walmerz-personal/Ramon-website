import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './BookingForm.css';

const FORM_NAME = 'inquiry';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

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
    const [submitStatus, setSubmitStatus] = useState('idle'); // idle | success | error
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        setFormData((prev) => ({ ...prev, eventType: defaultType }));
    }, [defaultType]);

    const validateField = (name, value) => {
        const en = language === 'en';
        switch (name) {
            case 'name':
                if (!String(value).trim()) {
                    return en ? 'Add your name or organization so we know who to greet.' : 'Añade tu nombre u organización para saber a quién dirigirnos.';
                }
                return undefined;
            case 'email':
                if (!String(value).trim()) {
                    return en ? 'An email address lets me reply to you.' : 'Un correo permite responderte.';
                }
                if (!emailOk(value)) {
                    return en ? 'That email does not look quite right — double-check it?' : 'Este correo no parece válido — ¿puedes revisarlo?';
                }
                return undefined;
            case 'message':
                if (!String(value).trim()) {
                    return en ? 'A few sentences about your plans help me respond usefully.' : 'Unas frases sobre tus planes ayudan a responder bien.';
                }
                if (String(value).trim().length < 15) {
                    return en ? 'A bit more detail (dates, city, or repertoire) goes a long way.' : 'Un poco más de detalle (fechas, ciudad o repertorio) ayuda mucho.';
                }
                return undefined;
            default:
                return undefined;
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (fieldErrors[name]) {
            setFieldErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const msg = validateField(name, value);
        setFieldErrors((prev) => {
            const next = { ...prev };
            if (msg) next[name] = msg;
            else delete next[name];
            return next;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const nextErrors = {};
        ['name', 'email', 'message'].forEach((key) => {
            const msg = validateField(key, formData[key]);
            if (msg) nextErrors[key] = msg;
        });
        setFieldErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setSubmitting(true);
        setSubmitStatus('idle');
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
            setSubmitStatus('success');
            setFieldErrors({});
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
            setSubmitStatus('error');
        } finally {
            setSubmitting(false);
        }
    };

    const labels = {
        name: language === 'en' ? 'Name / Organization' : 'Nombre / Organización',
        email: language === 'en' ? 'Email address' : 'Correo electrónico',
        eventType: language === 'en' ? 'Inquiry type' : 'Tipo de consulta',
        date: language === 'en' ? 'Event or project date' : 'Fecha del evento o proyecto',
        venue: language === 'en' ? 'Venue / Location / Project' : 'Lugar / Ubicación / Proyecto',
        message: language === 'en' ? 'Message / Details' : 'Mensaje / Detalles',
        submit: language === 'en' ? 'Send inquiry' : 'Enviar consulta',
        submitting: language === 'en' ? 'Sending…' : 'Enviando…'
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
            noValidate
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
                    onBlur={handleBlur}
                    required
                    aria-invalid={fieldErrors.name ? 'true' : 'false'}
                    aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                    className={fieldErrors.name ? 'input-invalid' : ''}
                />
                {fieldErrors.name && (
                    <p id="name-error" className="field-error" role="alert">
                        {fieldErrors.name}
                    </p>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="email">{labels.email}</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={fieldErrors.email ? 'true' : 'false'}
                    aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                    className={fieldErrors.email ? 'input-invalid' : ''}
                />
                {fieldErrors.email && (
                    <p id="email-error" className="field-error" role="alert">
                        {fieldErrors.email}
                    </p>
                )}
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
                        {eventTypes.map((type) => (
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
                    onBlur={handleBlur}
                    rows="5"
                    required
                    aria-invalid={fieldErrors.message ? 'true' : 'false'}
                    aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                    className={fieldErrors.message ? 'input-invalid' : ''}
                ></textarea>
                {fieldErrors.message && (
                    <p id="message-error" className="field-error" role="alert">
                        {fieldErrors.message}
                    </p>
                )}
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
                {submitting ? labels.submitting : labels.submit}
            </button>
            {submitStatus === 'success' && (
                <p className="form-message form-success" role="status" aria-live="polite">
                    {language === 'en'
                        ? 'Thank you — your note is in. I will reply personally within a day.'
                        : 'Gracias — ya recibí tu mensaje. Te responderé personalmente en un día.'}
                </p>
            )}
            {submitStatus === 'error' && (
                <p className="form-message form-error" role="alert">
                    {language === 'en'
                        ? 'This did not go through — your message is still here. Try again, or email ramoncatalan08@gmail.com and we will sort it out.'
                        : 'No se pudo enviar — tu texto sigue aquí. Inténtalo de nuevo o escribe a ramoncatalan08@gmail.com y lo resolvemos.'}
                </p>
            )}
        </form>
    );
};

export default BookingForm;
