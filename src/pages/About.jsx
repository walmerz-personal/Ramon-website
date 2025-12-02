import React, { useEffect } from 'react';
import { Download, Award, Music, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

const About = () => {
    const { language } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const bio = {
        en: {
            title: "Biography",
            intro: "Ramon Catalan is a versatile Chilean-American pianist, conductor, and composer whose artistry bridges the worlds of classical performance, sacred music, and original composition.",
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
            intro: "Ramon Catalan es un versátil pianista, director y compositor chileno-estadounidense cuyo arte une los mundos de la interpretación clásica, la música sacra y la composición original.",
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

    return (
        <div className="about-page">
            <div className="about-hero">
                <div className="container">
                    <h1>{content.title}</h1>
                </div>
            </div>

            <div className="container about-content">
                <div className="bio-section">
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
                                <a href="/press-kit.zip" className="btn btn-outline-dark full-width">
                                    <Download size={18} /> {language === 'en' ? 'Download EPK' : 'Descargar EPK'}
                                </a>
                            </div>

                            <div className="sidebar-card stats-card">
                                <div className="stat-item">
                                    <Award className="icon" />
                                    <span>Steinway Artist</span>
                                </div>
                                <div className="stat-item">
                                    <Music className="icon" />
                                    <span>ASCAP Member</span>
                                </div>
                                <div className="stat-item">
                                    <BookOpen className="icon" />
                                    <span>Juilliard Alumni</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
