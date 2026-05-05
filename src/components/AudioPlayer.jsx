import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, ChevronDown, ChevronUp } from 'lucide-react';

const MINIMIZED_KEY = 'ramon-audio-player-minimized';
import './AudioPlayer.css';

// Ramon's music playlist from YouTube
const YOUTUBE_PLAYLIST_ID = 'PLKlb8yENSE1x6SksgreMiUhSDX8DJE2IK';
const ARTIST_NAME = 'Ramon Catalan';

const waitForYouTubeAPI = () => {
    if (typeof window !== 'undefined' && window.YT && window.YT.Player) {
        return Promise.resolve();
    }
    return new Promise((resolve) => {
        const check = () => {
            if (window.YT && window.YT.Player) {
                resolve();
                return;
            }
            setTimeout(check, 100);
        };
        if (typeof window !== 'undefined') {
            window.onYouTubeIframeAPIReady = () => resolve();
            check();
        } else {
            resolve();
        }
    });
};

const AudioPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [trackTitle, setTrackTitle] = useState('');
    const [isReady, setIsReady] = useState(false);
    const [minimized, setMinimized] = useState(() => {
        try {
            return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(MINIMIZED_KEY) === '1';
        } catch {
            return false;
        }
    });
    const playerRef = useRef(null);
    const containerRef = useRef(null);

    const toggleMinimized = () => {
        setMinimized((m) => {
            const next = !m;
            try {
                sessionStorage.setItem(MINIMIZED_KEY, next ? '1' : '0');
            } catch {
                /* ignore */
            }
            return next;
        });
    };

    useEffect(() => {
        let player = null;

        const initPlayer = async () => {
            await waitForYouTubeAPI();
            if (!containerRef.current || !window.YT) return;

            player = new window.YT.Player(containerRef.current, {
                height: 1,
                width: 1,
                playerVars: {
                    listType: 'playlist',
                    list: YOUTUBE_PLAYLIST_ID,
                    autoplay: 0,
                    controls: 0,
                    disablekb: 1,
                    fs: 0,
                    modestbranding: 1,
                    rel: 0,
                    showinfo: 0,
                },
                events: {
                    onReady: (event) => {
                        playerRef.current = event.target;
                        setIsReady(true);
                        const data = event.target.getVideoData && event.target.getVideoData();
                        if (data && data.title) {
                            setTrackTitle(data.title);
                        } else {
                            setTrackTitle('Ramon Catalan – Music');
                        }
                    },
                    onStateChange: (event) => {
                        const state = event.data;
                        // YT.PlayerState.PLAYING = 1, PAUSED = 2, BUFFERING = 3, ENDED = 0
                        setIsPlaying(state === 1 || state === 3);
                        if (event.target.getVideoData) {
                            const data = event.target.getVideoData();
                            if (data && data.title) setTrackTitle(data.title);
                        }
                    },
                },
            });
        };

        initPlayer();
        return () => {
            if (player && player.destroy) player.destroy();
            playerRef.current = null;
        };
    }, []);

    const togglePlay = () => {
        const p = playerRef.current;
        if (!p || !isReady) return;
        if (isPlaying) p.pauseVideo();
        else p.playVideo();
    };

    const nextTrack = () => {
        const p = playerRef.current;
        if (!p || !isReady) return;
        p.nextVideo();
        setIsPlaying(true);
    };

    const prevTrack = () => {
        const p = playerRef.current;
        if (!p || !isReady) return;
        p.previousVideo();
        setIsPlaying(true);
    };

    const displayTitle = trackTitle || (isReady ? 'Loading…' : 'Ramon Catalan – Music');

    return (
        <div className={`audio-player${minimized ? ' audio-player--minimized' : ''}`}>
            {/* Hidden YouTube player - required for API playback */}
            <div
                ref={containerRef}
                className="youtube-player-hidden"
                aria-hidden="true"
            />
            <div className="player-container">
                <button
                    type="button"
                    className="minimize-toggle"
                    onClick={toggleMinimized}
                    aria-expanded={!minimized}
                    aria-label={minimized ? 'Expand music player' : 'Minimize music player'}
                >
                    {minimized ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                </button>
                <div className={`track-info${minimized ? ' track-info--compact' : ''}`}>
                    <span className="track-title">{displayTitle}</span>
                    {!minimized && <span className="track-artist">{ARTIST_NAME}</span>}
                </div>

                <div className="player-controls">
                    <button
                        type="button"
                        className="control-btn"
                        onClick={prevTrack}
                        disabled={!isReady}
                        aria-label="Previous track"
                    >
                        <SkipBack size={20} />
                    </button>
                    <button
                        type="button"
                        className="control-btn play-btn"
                        onClick={togglePlay}
                        disabled={!isReady}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                    </button>
                    <button
                        type="button"
                        className="control-btn"
                        onClick={nextTrack}
                        disabled={!isReady}
                        aria-label="Next track"
                    >
                        <SkipForward size={20} />
                    </button>
                </div>

                {!minimized && (
                    <div className="volume-control">
                        <Volume2 size={18} aria-hidden />
                        <div className="volume-slider">
                            <div className="volume-level" style={{ width: '70%' }}></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AudioPlayer;
