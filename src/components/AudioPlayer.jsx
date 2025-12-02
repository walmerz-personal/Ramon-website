import React, { useState, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import './AudioPlayer.css';

const AudioPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrack, setCurrentTrack] = useState(0);

    // Mock playlist
    const playlist = [
        { title: "Nocturne in E Flat Major", artist: "Ramon Catalan", duration: "4:12" },
        { title: "Symphony No. 5 (Conducting)", artist: "Berlin Sinfonietta", duration: "8:45" },
        { title: "Original Composition #1", artist: "Ramon Catalan", duration: "3:30" }
    ];

    const togglePlay = () => setIsPlaying(!isPlaying);

    const nextTrack = () => {
        setCurrentTrack((prev) => (prev + 1) % playlist.length);
        setIsPlaying(true);
    };

    const prevTrack = () => {
        setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length);
        setIsPlaying(true);
    };

    return (
        <div className="audio-player">
            <div className="player-container">
                <div className="track-info">
                    <span className="track-title">{playlist[currentTrack].title}</span>
                    <span className="track-artist">{playlist[currentTrack].artist}</span>
                </div>

                <div className="player-controls">
                    <button className="control-btn" onClick={prevTrack}><SkipBack size={20} /></button>
                    <button className="control-btn play-btn" onClick={togglePlay}>
                        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                    </button>
                    <button className="control-btn" onClick={nextTrack}><SkipForward size={20} /></button>
                </div>

                <div className="volume-control">
                    <Volume2 size={18} />
                    <div className="volume-slider">
                        <div className="volume-level" style={{ width: '70%' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AudioPlayer;
