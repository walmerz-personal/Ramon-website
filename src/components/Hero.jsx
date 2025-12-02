import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';

const Hero = () => {
    const { language } = useLanguage();

    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">Ramon Catalan</h1>
                <p className="hero-tagline">
                    {language === 'en'
                        ? 'Pianist | Conductor | Composer'
                        : 'Pianista | Director | Compositor'}
                </p>
                <div className="hero-actions">
                    <Link to="/contact" className="btn btn-primary">
                        {language === 'en' ? 'Book Now' : 'Contratar'}
                    </Link>
                    <Link to="/performances" className="btn btn-outline">
                        {language === 'en' ? 'Upcoming Concerts' : 'Próximos Conciertos'} <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
