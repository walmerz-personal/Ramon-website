import React from 'react';
import './VideoEmbedGrid.css';

const VideoEmbedGrid = ({ items }) => {
    if (!items?.length) return null;

    return (
        <div className="video-embed-grid">
            {items.map(({ videoId, title, linkText }) => (
                <div key={videoId} className="video-embed-grid__cell">
                    <div className="video-embed-grid__video">
                        <iframe
                            src={`https://www.youtube.com/embed/${videoId}`}
                            title={title}
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                    <a
                        className="video-embed-grid__watch"
                        href={`https://www.youtube.com/watch?v=${videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {linkText || title}
                    </a>
                </div>
            ))}
        </div>
    );
};

export default VideoEmbedGrid;
