import React from 'react';
import { PlayCircle } from 'lucide-react';
import './MediaFeature.css';

const DEFAULT_CHANNEL = 'https://www.youtube.com/@Catalan1975';

const MediaFeature = ({
    videoId,
    photo,
    photoAlt,
    caption,
    channelHref = DEFAULT_CHANNEL,
    watchLabel = 'Watch more on YouTube',
    variant = 'default'
}) => {
    const embedSrc = `https://www.youtube.com/embed/${videoId}`;
    const watchHref = videoId
        ? `https://www.youtube.com/watch?v=${videoId}`
        : channelHref;

    return (
        <section className={`media-feature media-feature--${variant}`}>
            <div className="media-feature__grid">
                <div className="media-feature__video">
                    <iframe
                        src={embedSrc}
                        title={caption || 'Ramon Catalan video'}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>

                {photo && (
                    <figure className="media-feature__photo">
                        <img src={photo} alt={photoAlt || 'Ramon Catalan'} loading="lazy" />
                        {caption && <figcaption>{caption}</figcaption>}
                    </figure>
                )}
            </div>

            <div className="media-feature__cta">
                <a
                    className="media-feature__link"
                    href={watchHref}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <PlayCircle size={18} />
                    <span>{watchLabel}</span>
                </a>
            </div>
        </section>
    );
};

export default MediaFeature;
