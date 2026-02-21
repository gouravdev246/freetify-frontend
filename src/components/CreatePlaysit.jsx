import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import Navbar from "./Navbar";
import { Music, Plus, Search, ListMusic, Check, X, Loader2 } from "lucide-react";
import { BASE_URL } from "../config";

function CreatePlaylist() {
    const [songs, setSongs] = useState([]);
    const [playlistTitle, setPlaylistTitle] = useState("");
    const [selectedSongs, setSelectedSongs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    const { currentTrack, isPlaying, playSong } = useContext(AppContext);

    const fetchSongs = async () => {
        try {
            const response = await axios.get(`${BASE_URL}/api/music/songs`);
            setSongs(response.data.songs);
        } catch (err) {
            console.error("Error fetching songs:", err);
        }
    }

    useEffect(() => {
        fetchSongs();
    }, []);

    const toggleSong = (songId) => {
        if (selectedSongs.includes(songId)) {
            setSelectedSongs(selectedSongs.filter(id => id !== songId));
        } else {
            setSelectedSongs([...selectedSongs, songId]);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!playlistTitle) {
            setMessage({ type: "error", text: "Please enter a playlist name" });
            return;
        }
        if (selectedSongs.length === 0) {
            setMessage({ type: "error", text: "Please select at least one song" });
            return;
        }

        setIsSubmitting(true);
        setMessage({ type: "", text: "" });

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(`${BASE_URL}/api/music/create-album`, {
                title: playlistTitle,
                musics: selectedSongs
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                withCredentials: true
            });

            setMessage({ type: "success", text: "Playlist created successfully!" });
            setPlaylistTitle("");
            setSelectedSongs([]);
        } catch (err) {
            console.error("Error creating playlist:", err);
            setMessage({
                type: "error",
                text: err.response?.data?.message || "Error creating playlist. Make sure you are logged in."
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    const filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.artist?.username?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <Navbar />
            <div className="main-content">
                <div className="hero-section cp-hero">
                    <div className="hero-content">
                        <div className="logo-icon-bg mb-4">
                            <ListMusic size={24} color="white" />
                        </div>
                        <h1 className="hero-title cp-title">Create Playlist</h1>
                        <p className="hero-subtitle">Curate your perfect collection of sounds</p>
                    </div>
                </div>

                <div className="glass card cp-form-card">
                    {message.text && (
                        <div className={`message-banner ${message.type}`}>
                            {message.type === 'success' ? <Check size={20} /> : <X size={20} />}
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="section-header" style={{ marginBottom: '0.5rem' }}>
                            <h2 className="section-title" style={{ fontSize: '1.25rem' }}>Playlist Details</h2>
                        </div>

                        <div className="input-group">
                            <div className="input-icon">
                                <Plus size={18} />
                            </div>
                            <input
                                type="text"
                                className="input-field"
                                placeholder="My Awesome Playlist"
                                value={playlistTitle}
                                onChange={(e) => setPlaylistTitle(e.target.value)}
                            />
                        </div>

                        <div className="section-header cp-selection-header">
                            <h2 className="section-title" style={{ fontSize: '1.25rem' }}>Select Songs ({selectedSongs.length})</h2>
                            <div className="input-group cp-search-group">
                                <div className="input-icon">
                                    <Search size={16} />
                                </div>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="Search songs..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ marginBottom: 0, padding: '0.6rem 2.5rem' }}
                                />
                            </div>
                        </div>

                        <div className="music-grid cp-songs-grid">
                            {filteredSongs.length > 0 ? (
                                filteredSongs.map((song) => (
                                    <div
                                        key={song._id}
                                        className={`glass card cp-song-card ${selectedSongs.includes(song._id) ? 'selected' : ''}`}
                                        onClick={() => toggleSong(song._id)}
                                        style={{
                                            borderColor: selectedSongs.includes(song._id) ? 'var(--accent-blue)' : 'transparent',
                                            background: selectedSongs.includes(song._id) ? 'rgba(59, 130, 246, 0.1)' : 'var(--glass)'
                                        }}
                                    >
                                        <div className="card-image-container cp-song-image">
                                            <div className="cp-song-placeholder">
                                                <Music size={20} color="var(--text-secondary)" />
                                            </div>
                                        </div>
                                        <div style={{ flex: 1, overflow: 'hidden' }}>
                                            <p className="card-title" style={{ fontSize: '0.9rem' }}>{song.title}</p>
                                            <p className="card-subtitle" style={{ fontSize: '0.8rem' }}>{song.artist?.username || 'Unknown Artist'}</p>
                                        </div>
                                        {selectedSongs.includes(song._id) && (
                                            <div className="cp-check-badge">
                                                <Check size={14} color="white" />
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div className="cp-empty-state">
                                    <Music size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                                    <p>No songs found</p>
                                </div>
                            )}
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <button
                                type="submit"
                                className="btn-primary-large"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    <>
                                        <Plus size={20} />
                                        Create Playlist
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                <style>{`
                    .cp-hero {
                        min-height: 250px;
                        margin-bottom: 2rem;
                    }
                    .cp-title {
                        font-size: 3rem;
                    }
                    .cp-form-card {
                        padding: 2.5rem;
                        cursor: default;
                    }
                    .message-banner {
                        padding: 1rem;
                        border-radius: 12px;
                        marginBottom: 1.5rem;
                        display: flex;
                        align-items: center;
                        gap: 0.75rem;
                        border: 1px solid transparent;
                    }
                    .message-banner.success {
                        background: rgba(34, 197, 94, 0.1);
                        border-color: #22c55e;
                        color: #4ade80;
                    }
                    .message-banner.error {
                        background: rgba(239, 68, 68, 0.1);
                        border-color: #ef4444;
                        color: #f87171;
                    }
                    .cp-selection-header {
                        margin-top: 1.5rem;
                        margin-bottom: 0.5rem;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 1rem;
                    }
                    .cp-search-group {
                        max-width: 300px;
                    }
                    .cp-songs-grid {
                        max-height: 400px;
                        overflowY: auto;
                        padding: 0.5rem;
                        gridTemplateColumns: repeat(auto-fill, minmax(280px, 1fr));
                        gap: 1rem;
                        background: rgba(0,0,0,0.2);
                        border-radius: 16px;
                        border: 1px solid var(--glass-border);
                    }
                    .cp-song-card {
                        padding: 1rem !important;
                        display: flex !important;
                        align-items: center !important;
                        gap: 1rem !important;
                        margin-bottom: 0 !important;
                    }
                    .cp-song-image {
                        width: 50px !important;
                        height: 50px !important;
                        margin-bottom: 0 !important;
                    }
                    .cp-song-placeholder {
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(45deg, #1e293b, #334155);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .cp-check-badge {
                        background: var(--accent-blue);
                        border-radius: 50%;
                        width: 24px;
                        height: 24px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .cp-empty-state {
                        grid-column: 1/-1;
                        text-align: center;
                        padding: 3rem;
                        color: var(--text-secondary);
                    }
                    .mb-4 { margin-bottom: 1rem; }

                    @media (max-width: 768px) {
                        .cp-form-card {
                            padding: 1.5rem;
                        }
                        .cp-title {
                            font-size: 2.25rem;
                        }
                        .cp-selection-header {
                            flex-direction: column;
                            align-items: stretch;
                        }
                        .cp-search-group {
                            max-width: none;
                        }
                        .cp-songs-grid {
                            grid-template-columns: 1fr;
                        }
                    }
                `}</style>
            </div>
        </>
    );
}

export default CreatePlaylist;
