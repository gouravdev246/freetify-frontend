import React, { useContext, useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle, ListMusic } from 'lucide-react';
import { AppContext } from '../context/AppContext';

function MusicPlayer() {
    const { currentTrack, isPlaying, togglePlay, audioRef } = useContext(AppContext);
    const [progress, setProgress] = useState(0);

    // Set up audio event listeners
    useEffect(() => {
        const audio = audioRef.current;

        const onTimeUpdate = () => {
            if (audio.duration) {
                setProgress((audio.currentTime / audio.duration) * 100);
            }
        };

        audio.addEventListener('timeupdate', onTimeUpdate);
        return () => audio.removeEventListener('timeupdate', onTimeUpdate);
    }, [audioRef]);

    const handleProgressChange = (e) => {
        const audio = audioRef.current;
        if (audio && audio.duration) {
            audio.currentTime = (e.target.value / 100) * audio.duration;
            setProgress(e.target.value);
        }
    };

    const handleVolumeChange = (e) => {
        audioRef.current.volume = e.target.value / 100;
    };

    if (!currentTrack) return null;

    return (
        <div className="music-player-bar glass active">
            {/* Song Info */}
            <div className="player-song-info">
                <div className="player-album-art">
                    <img src="https://shorturl.at/gRV9S" alt="current-song" />
                </div>
                <div className="player-text">
                    <div className="player-title">{currentTrack.title}</div>
                    <div className="player-artist">Artist</div>
                </div>
            </div>

            {/* Controls */}
            <div className="player-controls-container">
                <div className="player-buttons">
                    <button className="player-icon-btn"><Shuffle size={18} /></button>
                    <button className="player-icon-btn skip"><SkipBack size={20} fill="currentColor" /></button>
                    <button className="player-play-btn" onClick={togglePlay}>
                        {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                    </button>
                    <button className="player-icon-btn skip"><SkipForward size={20} fill="currentColor" /></button>
                    <button className="player-icon-btn"><Repeat size={18} /></button>
                </div>
                <div className="player-progress-bar">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={handleProgressChange}
                        className='w-full accent-white cursor-pointer'
                        style={{ '--progress': `${progress}%` }}
                    />
                </div>
            </div>

            {/* Volume & Extras */}
            <div className="player-extras">
                <Volume2 size={20} color="var(--text-secondary)" />
                <div className="volume-slider">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        defaultValue="70"
                        onChange={handleVolumeChange}
                    />
                </div>
                <ListMusic size={20} color="var(--text-secondary)" />
            </div>

            <style>{`
                .music-player-bar {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 90px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 1.5rem;
                    z-index: 2000;
                    background: rgba(13, 17, 23, 0.95);
                    backdrop-filter: blur(10px);
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                    box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.5);
                }

                .player-song-info {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    width: 300px;
                }

                .player-album-art {
                    width: 56px;
                    height: 56px;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                }

                .player-album-art img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .player-text {
                    display: flex;
                    flex-direction: column;
                    width: 200px;
                }

                .player-title {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: white;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .player-artist {
                    font-size: 0.75rem;
                    color: var(--text-secondary);
                }

                .player-controls-container {
                    flex: 1;
                    max-width: 600px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                }

                .player-buttons {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }

                .player-icon-btn {
                    background: transparent;
                    color: var(--text-secondary);
                    border: none;
                    cursor: pointer;
                    transition: color 0.2s;
                }

                .player-icon-btn:hover {
                    color: white;
                }

                .player-play-btn {
                    width: 40px;
                    height: 40px;
                    background: white;
                    color: black;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.2s;
                    border: none;
                    cursor: pointer;
                }

                .player-play-btn:hover {
                    transform: scale(1.05);
                }

                .player-progress-bar {
                    width: 100%;
                    padding: 0 1rem;
                }

                .player-progress-bar input {
                    width: 100%;
                    height: 4px;
                    -webkit-appearance: none;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 2px;
                    outline: none;
                    cursor: pointer;
                }

                .player-progress-bar input::-webkit-slider-runnable-track {
                    height: 4px;
                    border-radius: 2px;
                    background: linear-gradient(to right, #3b82f6 0%, #3b82f6 var(--progress, 0%), rgba(255, 255, 255, 0.1) var(--progress, 0%), rgba(255, 255, 255, 0.1) 100%);
                }

                .player-progress-bar input::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    width: 12px;
                    height: 12px;
                    background: white;
                    border-radius: 50%;
                    cursor: pointer;
                    margin-top: -4px;
                    opacity: 0;
                    transition: opacity 0.2s;
                }

                .player-progress-bar:hover input::-webkit-slider-thumb {
                    opacity: 1;
                }

                .player-extras {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    width: 300px;
                    justify-content: flex-end;
                }

                .volume-slider {
                    width: 100px;
                }

                .volume-slider input {
                    width: 100%;
                    height: 4px;
                }

                @media (max-width: 768px) {
                    .music-player-bar {
                        height: 80px;
                        padding: 0 1rem;
                    }
                    
                    .player-song-info {
                        width: auto;
                        flex: 1;
                    }
                    
                    .player-album-art {
                        width: 40px;
                        height: 40px;
                    }
                    
                    .player-text {
                        width: auto;
                    }
                    
                    .player-title {
                        font-size: 0.8rem;
                        max-width: 120px;
                    }
                    
                    .player-artist {
                        font-size: 0.7rem;
                    }
                    
                    .player-controls-container {
                        max-width: none;
                        width: auto;
                        flex: 0;
                    }
                    
                    .player-buttons {
                        gap: 1rem;
                    }
                    
                    .player-icon-btn {
                        display: none; /* Hide shuffle, repeat on mobile */
                    }
                    
                    .player-icon-btn.skip {
                        display: flex; /* Always show skip on mobile */
                    }
                    
                    .player-progress-bar {
                        display: none; /* Hide progress bar on small devices in the bar */
                    }
                    
                    .player-extras {
                        display: none;
                    }
                }
            `}</style>
        </div>
    );
}

export default MusicPlayer;
