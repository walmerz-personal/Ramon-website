import React, { useEffect } from 'react';
import { Download } from 'lucide-react';
import MediaFeature from '../components/MediaFeature';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

const ABOUT_GALLERY_COPY = {
    en: {
        heading: 'Gallery',
        stageCaption: 'On stage beside a Steinway grand piano.',
        stageAlt:
            'Performer on stage beside a Steinway grand piano, acknowledging the audience.',
        portraitCaption: 'In the studio.',
        portraitAlt:
            'Portrait in formal attire with scarf and conductor’s baton.',
    },
    es: {
        heading: 'Galería',
        stageCaption: 'En escena junto a un piano Steinway.',
        stageAlt:
            'Intérprete en escena junto a un piano de cola Steinway, saludando al público.',
        portraitCaption: 'En el estudio.',
        portraitAlt:
            'Retrato en vestimenta formal con bufanda y batuta de director.',
    },
};

const About = () => {
    const { language } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const bio = {
        en: {
            title: "Biography",
            intro: "Ramon Catalan is a Chilean-American pianist, conductor, and composer. His music is built on charming melancholic melodies — a blend of South America's folkloric roots with romantic and modern soundscapes. It's the melodies that set his work apart.",
            education: "He holds Master's degrees in Piano Performance and Orchestral Conducting from Florida International University, where he studied under Kemal Gekic and Maestro Carlos Riazuelo. His training includes studies at The Juilliard School with Maestro Vincent La Selva and international masterclasses in Berlin.",
            highlights: [
                "Performances at Carnegie Hall and St. Patrick's Cathedral, NYC",
                "Selected as one of 11 conductors worldwide for the Berlin Sinfonietta",
                "Steinway Educational Partnership Member",
                "Named 'Top 155 Classical Pianists of the Future' (2015)"
            ],
            quote: "His musical instincts are of high order."
        },
        es: {
            title: "Biografía",
            intro: "Ramon Catalan es un pianista, director y compositor chileno-estadounidense. Su música se sustenta en melodías melancólicas y encantadoras — una mezcla de raíces folclóricas sudamericanas con paisajes sonoros románticos y modernos. Son las melodías lo que distinguen su obra.",
            education: "Posee maestrías en Interpretación de Piano y Dirección Orquestal de la Universidad Internacional de Florida, donde estudió con Kemal Gekic y el Maestro Carlos Riazuelo. Su formación incluye estudios en The Juilliard School con el Maestro Vincent La Selva y clases magistrales internacionales en Berlín.",
            highlights: [
                "Actuaciones en Carnegie Hall y la Catedral de San Patricio, NYC",
                "Seleccionado como uno de los 11 directores a nivel mundial para la Berlin Sinfonietta",
                "Miembro de la Asociación Educativa Steinway",
                "Nombrado 'Top 155 Pianistas Clásicos del Futuro' (2015)"
            ],
            quote: "Sus instintos musicales son de alto orden."
        }
    };

    const content = language === 'en' ? bio.en : bio.es;
    const gallery = ABOUT_GALLERY_COPY[language === 'en' ? 'en' : 'es'];

    return (
        <div className="about-page">
            <div className="about-hero">
                <div className="container">
                    <h1>{content.title}</h1>
                </div>
            </div>

            <div className="container about-content">
                <div className="bio-section">
                    <figure className="bio-portrait">
                        <img
                            src="/images/ramon/ramon-portrait-ny.jpg"
                            alt={language === 'en'
                                ? 'Portrait of Ramon Catalan in New York'
                                : 'Retrato de Ramon Catalan en Nueva York'}
                            loading="lazy"
                        />
                        <figcaption>
                            {language === 'en' ? 'Ramon Catalan, New York' : 'Ramon Catalan, Nueva York'}
                        </figcaption>
                    </figure>

                    <p className="bio-intro">{content.intro}</p>

                    <div className="bio-grid">
                        <div className="bio-text">
                            <h3>{language === 'en' ? 'Education & Training' : 'Educación y Formación'}</h3>
                            <p>{content.education}</p>

                            <h3>{language === 'en' ? 'Career Highlights' : 'Destacados de Carrera'}</h3>
                            <ul className="highlights-list">
                                {content.highlights.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>

                            <blockquote className="bio-quote">
                                "{content.quote}"
                                <cite>— Kemal Gekic</cite>
                            </blockquote>
                        </div>

                        <div className="bio-sidebar">
                            <div className="sidebar-card download-card">
                                <h3>{language === 'en' ? 'Press Kit' : 'Kit de Prensa'}</h3>
                                <p>{language === 'en' ? 'Download high-res photos and full bio.' : 'Descargar fotos de alta resolución y biografía completa.'}</p>
                                <a href="/press-kit.pdf" className="btn btn-outline-dark full-width" download>
                                    <Download size={18} /> {language === 'en' ? 'Download EPK' : 'Descargar EPK'}
                                </a>
                            </div>
                        </div>
                    </div>

                    <section className="about-gallery" aria-labelledby="about-gallery-heading">
                        <h3 id="about-gallery-heading">{gallery.heading}</h3>
                        <div className="about-gallery__grid">
                            <figure className="about-gallery__figure">
                                <img
                                    src="/images/ramon/ramon-winterreise-stage.png"
                                    alt={gallery.stageAlt}
                                    loading="lazy"
                                />
                                <figcaption>{gallery.stageCaption}</figcaption>
                            </figure>
                            <figure className="about-gallery__figure">
                                <img
                                    src="/images/ramon/ramon-winterreise-portrait.png"
                                    alt={gallery.portraitAlt}
                                    loading="lazy"
                                />
                                <figcaption>{gallery.portraitCaption}</figcaption>
                            </figure>
                        </div>
                    </section>

                    <div className="bio-listen">
                        <h3>{language === 'en' ? 'Hear him play' : 'Escúchalo tocar'}</h3>
                        <MediaFeature
                            videoId="oSRT9QhhB5Y"
                            photo="/images/ramon/ramon-panama-youth.jpg"
                            photoAlt={language === 'en'
                                ? 'Ramon Catalan conducting the Florida International University Symphony Orchestra'
                                : 'Ramon Catalan dirigiendo la Orquesta Sinfónica de Florida International University'}
                            caption={language === 'en'
                                ? 'Ramon Catalan in performance'
                                : 'Ramon Catalan en concierto'}
                            watchLabel={language === 'en' ? 'Watch on YouTube' : 'Ver en YouTube'}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
