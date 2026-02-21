import { useState, useEffect } from "react"
import axios from "axios"
import { useContext } from "react"
import { AppContext } from "../context/AppContext"
import Navbar from "./Navbar"
import { Play, Pause, TrendingUp, ChevronRight } from 'lucide-react';
import { useParams } from "react-router-dom";
import { BASE_URL } from "../config";


function AlbumOpen() {
    const { openAlbum, setOpenAlbum, currentTrack, isPlaying, playSong, songs } = useContext(AppContext)
    const { playlistID } = useParams();




    const fetchAlbumById = async () => {
        const response = await axios.get(`${BASE_URL}/api/music/album/${playlistID}`)
        setOpenAlbum(response.data.album)
    }
    useEffect(() => {
        fetchAlbumById()
    }, [playlistID])
    return (
        <div className="app-container">
            <Navbar />
            <main className="main-content">
                {/* Album Hero */}
                <div className="hero-section album-hero">
                    <div className="hero-content">
                        <div className="logo-icon-bg mb-4">
                            <TrendingUp size={24} color="white" />
                        </div>
                        <h1 className="hero-title">{openAlbum?.title || "Album"}</h1>
                        <p className="hero-subtitle">
                            {openAlbum?.music?.length || 0} Tracks • Curated Collection
                        </p>
                    </div>
                </div>

                <section>
                    <div className="section-header">
                        <div className="section-title-wrapper">
                            <h3 className="section-title">Tracks</h3>
                        </div>
                    </div>

                    <div className="music-grid">
                        {openAlbum?.music?.map((song) => (
                            <div key={song._id || song.id} className="card" onClick={() => playSong(song)}>
                                <div className="card-image-container">
                                    <img src="https://shorturl.at/gRV9S" alt="song" className="card-image" />
                                    <div className={`play-button-overlay ${(currentTrack?._id === song._id) && isPlaying ? 'active' : ''}`}>
                                        {(currentTrack?._id === song._id) && isPlaying ?
                                            <Pause size={24} fill="white" color="white" /> :
                                            <Play size={24} fill="white" color="white" />
                                        }
                                    </div>
                                </div>
                                <h4 className="card-title">{song.title}</h4>
                                <p className="card-subtitle">{song.artist?.username || "Artist"}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <style>{`
                .album-hero {
                    min-height: 250px;
                    margin-bottom: 2rem;
                    background: linear-gradient(135deg, #1e293b, #0f172a);
                }
                .mb-4 { margin-bottom: 1rem; }
                .section-title-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                @media (max-width: 768px) {
                    .album-hero {
                        min-height: 200px;
                        padding: 1.5rem;
                    }
                }
            `}</style>
        </div>
    )
}

export default AlbumOpen