import React, { useEffect, useState, useContext } from 'react';
import Navbar from "./Navbar";
import axios from 'axios';
import { Play, Heart, Clock, MoreHorizontal, ChevronRight, TrendingUp, Sparkles, Disc, Pause } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { BASE_URL } from '../config';

function Home() {
  const [songs, setSongs] = useState([])

  const { currentTrack, isPlaying, playSong } = useContext(AppContext);

  const fetchSongs = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/api/music/songs`)

      setSongs(response.data.songs)
    } catch (err) {
      console.error("Error fetching songs:", err);
    }
  }

  useEffect(() => {
    fetchSongs()
  }, [])

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="badge">
              <Sparkles size={14} />
              <span>New Release</span>
            </div>
            <h2 className="hero-title">Discover Your Sound</h2>
            <p className="hero-subtitle">
              Explore millions of songs, curated playlists, and exclusive creator content.
              Only on FreeTify.
            </p>
            <div className="hero-actions">
              <button className="btn-primary-large" onClick={() => songs.length > 0 && playSong(songs[0])}>
                <Play size={20} fill="currentColor" />
                Listen Now
              </button>
              <button className="btn-secondary-large">
                <Heart size={20} />
                Add to Favorites
              </button>
            </div>
          </div>
        </section>

        {/* Trending Section */}
        <section>
          <div className="section-header">
            <div className="section-title-wrapper">
              <TrendingUp size={24} color="var(--accent-blue)" />
              <h3 className="section-title">Trending Now</h3>
            </div>
            <a href="#" className="see-all">See all <ChevronRight size={16} /></a>
          </div>

          <div className="music-grid">
            {songs.map((song) => (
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
                <p className="card-subtitle">{song.artist.username}</p>
              </div>
            ))}
          </div>
        </section>


      </main>

      <style>{`
        .section-title-wrapper {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(59, 130, 246, 0.2);
          color: var(--accent-blue);
          padding: 0.4rem 0.8rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-primary-large {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--accent-blue);
          color: white;
          padding: 0.8rem 2rem;
          border-radius: 14px;
          font-weight: 600;
          font-size: 1rem;
          box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
        }

        .btn-primary-large:hover {
          background: #2563eb;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(59, 130, 246, 0.5);
        }

        .btn-secondary-large {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          padding: 0.8rem 2rem;
          border-radius: 14px;
          font-weight: 600;
          font-size: 1rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .btn-secondary-large:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .hero-actions {
            flex-direction: column;
            width: 100%;
          }
          .btn-primary-large, .btn-secondary-large {
            justify-content: center;
            width: 100%;
            padding: 1rem;
          }
          .hero-subtitle {
            font-size: 1rem;
          }
        }
        
        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;