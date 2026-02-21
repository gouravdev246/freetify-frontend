import React, { useState } from "react";
import axios from "axios";
import { Music, Type, Upload, ChevronLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from "./Navbar";
import { BASE_URL } from '../config';

function SongCreate() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [musicName, SetMusicName] = useState("")

    const songCreate = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.target);

        try {
            const token = localStorage.getItem('token');
            const musicApi = await axios.post(`${BASE_URL}/api/music/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                },
                withCredentials: true
            });

            console.log(musicApi.data);
            setSuccess(true);
            setTimeout(() => {
                navigate('/home');
            }, 2000);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Upload failed. Make sure you are logged in.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container">
            <Navbar />
            <div className="auth-container">
                <button className="back-button" onClick={() => navigate('/home')}>
                    <ChevronLeft size={24} />
                </button>

                <div className="auth-card glass">
                    <div className="auth-header">
                        <div className="auth-logo">
                            <div className="logo-icon-bg">
                                <Upload size={20} color="white" />
                            </div>
                            <h2>Create New Track</h2>
                        </div>
                        <p>Share your music with the world</p>
                    </div>

                    {success ? (
                        <div className="success-message">
                            <CheckCircle2 size={48} color="#10b981" />
                            <h3>Upload Successful!</h3>
                            <p>Your song has been uploaded and is ready to stream.</p>
                        </div>
                    ) : (
                        <form className="auth-form" onSubmit={songCreate}>
                            <div className="input-group">
                                <Type className="input-icon" size={18} />
                                <input
                                    type="text"
                                    placeholder="Song Title"
                                    name="title"
                                    className="input-field"
                                    required
                                    value={musicName}
                                    onChange={(e) => SetMusicName(e.target.value)}
                                />
                            </div>

                            <div className="file-upload-group">
                                <div className="file-input-wrapper">
                                    <Music className="input-icon" size={18} />
                                    <label htmlFor="file-upload" className="file-label">
                                        Choose Music File (MP3)
                                    </label>
                                    <input
                                        id="file-upload"
                                        type="file"
                                        name="music"
                                        accept="audio/mp3"
                                        className="file-input"
                                        onChange={(e) => SetMusicName(e.target.files[0].name)}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn-primary-large w-full mt-4" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        Uploading...
                                    </>
                                ) : (
                                    "Add Song"
                                )}
                            </button>
                        </form>
                    )}
                </div>

                <style>{`
                    .file-upload-group {
                        background: rgba(255, 255, 255, 0.05);
                        border: 1px dashed rgba(255, 255, 255, 0.2);
                        border-radius: 12px;
                        padding: 1.5rem;
                        margin-bottom: 0.5rem;
                        transition: all 0.3s ease;
                    }

                    .file-upload-group:hover {
                        background: rgba(255, 255, 255, 0.08);
                        border-color: var(--accent-blue);
                    }

                    .file-input-wrapper {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        gap: 0.75rem;
                        cursor: pointer;
                    }

                    .file-label {
                        color: var(--text-secondary);
                        font-size: 0.875rem;
                    }

                    .success-message {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        gap: 1rem;
                        text-align: center;
                        padding: 2rem 0;
                    }

                    .animate-spin {
                        animation: spin 1s linear infinite;
                    }

                    @keyframes spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        </div>
    );
}

export default SongCreate;