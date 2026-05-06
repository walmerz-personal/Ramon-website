import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';

const Hero = () => {
    const { language } = useLanguage();

    const tagline = language === 'en' ? 'Pianist · Conductor · Composer' : 'Pianista · Director · Compositor';
    const subtitle = language === 'en'
        ? 'Available for live performances and commissioned work'
        : 'Disponible para actuaciones en vivo y trabajo por encargo';
    const styleLine = language === 'en'
        ? 'Charming melancholic melodies — South American roots, romantic and modern soundscapes.'
        : 'Melodías melancólicas y encantadoras — raíces folclóricas sudamericanas con paisajes sonoros románticos y modernos.';

    const videoId = 'oSRT9QhhB5Y';
    const embedParams = '?autoplay=1&mute=1&loop=1&playlist=' + videoId + '&controls=0&showinfo=0&start=186&playsinline=1';

    return (
        <section className="hero">
            <div className="hero-video-wrap">
                <iframe
                    className="hero-video"
                    src={`https://www.youtube.com/embed/${videoId}${embedParams}`}
                    title="Hero background"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            </div>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">Ramon Catalan</h1>
                <p className="hero-tagline">{tagline}</p>
                <p className="hero-subtitle">{subtitle}</p>
                <p className="hero-style">{styleLine}</p>
                <div className="hero-actions">
                    <Link to="/contact?type=concert" className="btn btn-primary">
                        {language === 'en' ? 'Book a performance' : 'Reservar actuación'}
                    </Link>
                    <Link to="/services#commissions" className="btn-cta-secondary">
                        {language === 'en' ? 'Film or media commission' : 'Encargo cine o medios'}{' '}
                        <ArrowRight className="text-link__arrow" size={16} aria-hidden />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
