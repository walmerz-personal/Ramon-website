import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Ticket } from 'lucide-react';
import MediaFeature from '../components/MediaFeature';
import { useLanguage } from '../context/LanguageContext';
import './NewsEvents.css';

const NewsEvents = () => {
    const { language } = useLanguage();
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const events = [
        {
            id: 1,
            date: "2025-12-15",
            time: "19:30",
            title: "Christmas Concert",
            venue: "St. Patrick's Cathedral",
            location: "New York, NY",
            type: "sacred",
            ticketLink: "https://www.eventbrite.com/e/ramon-catalan-christmas-concert-tickets"
        },
        {
            id: 2,
            date: "2026-01-22",
            time: "20:00",
            title: "Piano Recital: Chopin & Liszt",
            venue: "Steinway Hall",
            location: "New York, NY",
            type: "concert",
            ticketLink: "https://www.eventbrite.com/e/ramon-catalan-piano-recital-tickets"
        },
        {
            id: 3,
            date: "2026-02-14",
            time: "18:00",
            title: "Valentine's Gala (Private)",
            venue: "The Plaza Hotel",
            location: "New York, NY",
            type: "private",
            ticketLink: null
        },
        {
            id: 4,
            date: "2026-03-10",
            time: "19:00",
            title: "Berlin Sinfonietta Guest Conductor",
            venue: "Philharmonie Berlin",
            location: "Berlin, Germany",
            type: "concert",
            ticketLink: "https://www.berliner-philharmoniker.de/en/tickets"
        }
    ];

    const filteredEvents = filter === 'all'
        ? events
        : events.filter(event => event.type === filter);

    return (
        <div className="news-events-page">
            <div className="news-events-header">
                <div className="container">
                    <h1>{language === 'en' ? 'News and Events' : 'Noticias y Eventos'}</h1>
                    <p className="news-events-intro">
                        {language === 'en'
                            ? 'Upcoming concerts, recent news, and featured performances.'
                            : 'Próximos conciertos, noticias recientes y actuaciones destacadas.'}
                    </p>
                </div>
            </div>

            <div className="container news-events-content">
                <MediaFeature
                    videoId="oSRT9QhhB5Y"
                    photo="/images/ramon/ramon-9833059.jpg"
                    photoAlt={language === 'en'
                        ? 'Ramon Catalan on stage during a live performance'
                        : 'Ramon Catalan en escena durante una actuación en vivo'}
                    caption={language === 'en'
                        ? 'Featured performance — watch a recent recital and original work.'
                        : 'Actuación destacada — mira un recital reciente y una obra original.'}
                    watchLabel={language === 'en' ? 'Watch more on YouTube' : 'Ver más en YouTube'}
                />

                <div className="filters">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        {language === 'en' ? 'All Events' : 'Todos'}
                    </button>
                    <button
                        className={`filter-btn ${filter === 'concert' ? 'active' : ''}`}
                        onClick={() => setFilter('concert')}
                    >
                        {language === 'en' ? 'Concerts' : 'Conciertos'}
                    </button>
                    <button
                        className={`filter-btn ${filter === 'sacred' ? 'active' : ''}`}
                        onClick={() => setFilter('sacred')}
                    >
                        {language === 'en' ? 'Sacred Music' : 'Música Sacra'}
                    </button>
                    <button
                        className={`filter-btn ${filter === 'private' ? 'active' : ''}`}
                        onClick={() => setFilter('private')}
                    >
                        {language === 'en' ? 'Private Events' : 'Eventos Privados'}
                    </button>
                </div>

                <div className="events-grid">
                    {filteredEvents.length > 0 ? (
                        filteredEvents.map(event => (
                            <div key={event.id} className="event-card">
                                <div className="event-date-badge">
                                    <span className="month">{new Date(event.date).toLocaleString(language === 'en' ? 'en-US' : 'es-ES', { month: 'short' })}</span>
                                    <span className="day">{new Date(event.date).getDate()}</span>
                                </div>

                                <div className="event-info">
                                    <div className="event-meta">
                                        <span><Clock size={14} /> {event.time}</span>
                                        <span><MapPin size={14} /> {event.location}</span>
                                    </div>
                                    <h3>{event.title}</h3>
                                    <p className="venue-name">{event.venue}</p>
                                </div>

                                <div className="event-action">
                                    {event.ticketLink ? (
                                        <a href={event.ticketLink} target="_blank" rel="noopener noreferrer" className="btn btn-small btn-ticket">
                                            <Ticket size={16} /> {language === 'en' ? 'Tickets' : 'Entradas'}
                                        </a>
                                    ) : (
                                        <span className="status-badge private">
                                            {language === 'en' ? 'Private' : 'Privado'}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="no-events">
                            {language === 'en' ? 'No upcoming events found.' : 'No se encontraron eventos próximos.'}
                        </p>
                    )}
                </div>

                <div className="archive-link">
                    <Link to="/contact" className="text-link">
                        {language === 'en' ? 'Request Past Performance Information' : 'Solicitar Información de Actuaciones Pasadas'}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NewsEvents;
