import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';

const Hero = () => {
    const { language } = useLanguage();
    const heroRef = useRef(null);

    useEffect(() => {
        const root = heroRef.current;
        if (!root) return;

        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

        const update = () => {
            if (mq.matches) {
                root.style.setProperty('--hero-parallax-progress', '0');
                return;
            }
            const rect = root.getBoundingClientRect();
            const h = Math.max(rect.height, 1);
            // 0 = hero aligned with top of viewport; ramps to 1 as hero scrolls up and out
            const raw = -rect.top / (h * 0.55);
            const p = Math.max(0, Math.min(1, raw));
            root.style.setProperty('--hero-parallax-progress', p.toFixed(4));
        };

        let raf = 0;
        const onScrollOrResize = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(update);
        };

        update();
        if (typeof mq.addEventListener === 'function') {
            mq.addEventListener('change', onScrollOrResize);
        } else {
            mq.addListener(onScrollOrResize);
        }
        window.addEventListener('scroll', onScrollOrResize, { passive: true });
        window.addEventListener('resize', onScrollOrResize, { passive: true });

        return () => {
            if (typeof mq.removeEventListener === 'function') {
                mq.removeEventListener('change', onScrollOrResize);
            } else {
                mq.removeListener(onScrollOrResize);
            }
            window.removeEventListener('scroll', onScrollOrResize);
            window.removeEventListener('resize', onScrollOrResize);
            cancelAnimationFrame(raf);
        };
    }, []);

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
        <section ref={heroRef} className="hero">
            <svg className="hero-filter-svg" aria-hidden="true" width="0" height="0">
                <defs>
                    <filter
                        id="hero-grain-filter"
                        x="-20%"
                        y="-20%"
                        width="140%"
                        height="140%"
                        filterUnits="objectBoundingBox"
                    >
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.85"
                            numOctaves="4"
                            stitchTiles="stitch"
                            result="grainNoise"
                        />
                        <feColorMatrix in="grainNoise" type="saturate" values="0" />
                    </filter>
                </defs>
            </svg>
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
            <div className="hero-grain" aria-hidden="true" />
            <div className="hero-vignette" aria-hidden="true" />
            <div className="hero-content">
                <div className="hero-scroll-layer hero-scroll-layer--deep">
                    <h1 className="hero-title">Ramon Catalan</h1>
                </div>
                <div className="hero-scroll-layer hero-scroll-layer--mid">
                    <p className="hero-tagline">{tagline}</p>
                </div>
                <div className="hero-scroll-layer hero-scroll-layer--soft">
                    <p className="hero-subtitle">{subtitle}</p>
                </div>
                <div className="hero-scroll-layer hero-scroll-layer--fine">
                    <p className="hero-style">{styleLine}</p>
                </div>
                <div className="hero-scroll-layer hero-scroll-layer--shallow">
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
            </div>
        </section>
    );
};

export default Hero;
