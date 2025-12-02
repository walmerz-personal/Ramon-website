import React, { useEffect, useState } from 'react';
import { Play, Image as ImageIcon, Video } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Media.css';

const Media = () => {
    const { language } = useLanguage();
    const [activeTab, setActiveTab] = useState('video');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const videos = [
        { id: 'dQw4w9WgXcQ', title: 'Rachmaninoff Piano Concerto No. 2' }, // Placeholder ID
        { id: 'dQw4w9WgXcQ', title: 'Conducting Berlin Sinfonietta' },
        { id: 'dQw4w9WgXcQ', title: 'Original Composition: "Eclipse"' }
    ];

    const photos = [
        'https://www.ramoncatalan.com/uploads/1/8/7/2/18726992/img-20210317-145938439-2_orig.jpg',
        'https://www.ramoncatalan.com/uploads/1/8/7/2/18726992/8787674_orig.jpg',
        'https://www.ramoncatalan.com/uploads/1/8/7/2/18726992/22809936-10105798497421577-625805262-n_orig.jpg',
        'https://www.ramoncatalan.com/uploads/1/8/7/2/18726992/20221204-090552-exported-53401_orig.jpg',
        'https://www.ramoncatalan.com/uploads/1/8/7/2/18726992/xmasfantasytitle_orig.png',
        'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop' // Keeping one high-quality generic piano shot
    ];

    return (
        <div className="media-page">
            <div className="media-header">
                <div className="container">
                    <h1>{language === 'en' ? 'Media Gallery' : 'Galería Multimedia'}</h1>
                </div>
            </div>

            <div className="container media-content">
                <div className="media-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'video' ? 'active' : ''}`}
                        onClick={() => setActiveTab('video')}
                    >
                        <Video size={18} /> {language === 'en' ? 'Videos' : 'Videos'}
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'photo' ? 'active' : ''}`}
                        onClick={() => setActiveTab('photo')}
                    >
                        <ImageIcon size={18} /> {language === 'en' ? 'Photos' : 'Fotos'}
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'audio' ? 'active' : ''}`}
                        onClick={() => setActiveTab('audio')}
                    >
                        <Play size={18} /> {language === 'en' ? 'Audio' : 'Audio'}
                    </button>
                </div>

                <div className="media-grid">
                    {activeTab === 'video' && (
                        <div className="video-grid">
                            {videos.map((video, index) => (
                                <div key={index} className="video-item">
                                    <div className="video-wrapper">
                                        <iframe
                                            src={`https://www.youtube.com/embed/${video.id}`}
                                            title={video.title}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                    <h3>{video.title}</h3>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'photo' && (
                        <div className="photo-grid">
                            {photos.map((photo, index) => (
                                <div key={index} className="photo-item">
                                    <img src={photo} alt={`Gallery item ${index + 1}`} loading="lazy" />
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'audio' && (
                        <div className="audio-list">
                            <div className="audio-placeholder">
                                <p>{language === 'en' ? 'Listen on your favorite platform:' : 'Escucha en tu plataforma favorita:'}</p>
                                <div className="streaming-links">
                                    <a href="https://open.spotify.com/artist/ramoncatalan" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">Spotify</a>
                                    <a href="https://music.apple.com/us/artist/ramon-catalan" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">Apple Music</a>
                                    <a href="https://music.youtube.com/channel/ramoncatalan" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">YouTube Music</a>
                                </div>
                                <p className="note">
                                    {language === 'en'
                                        ? 'Use the player at the bottom of the screen for samples.'
                                        : 'Usa el reproductor en la parte inferior de la pantalla para muestras.'}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Media;
