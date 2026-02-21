import React, { useState, useEffect, useContext } from 'react';
import Navbar from "./Navbar";
import { ListMusic, Plus, Play, MoreVertical, Heart, Clock, ChevronRight } from 'lucide-react';
import axios from 'axios';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../config';



function Playlist() {
  const { openAlbum, setOpenAlbum } = useContext(AppContext)
  const [albums, setAlbums] = useState([])
  const navigate = useNavigate()
  const { isLogin } = useContext(AppContext)

  const fetchAlbums = async () => {

    const response = await axios.get(`${BASE_URL}/api/music/albums`)

    setAlbums(response.data.albums)
  }

  useEffect(() => {
    fetchAlbums()
  }, [])



  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <div className="section-header playlist-header-main">
          <div className="section-title-wrapper">
            <ListMusic size={32} color="var(--accent-blue)" />
            <h2 className="section-title">All Albums</h2>
          </div>
          {isLogin && (
            <button className="btn-primary" onClick={() => navigate('/createplaylist')}>
              <Plus size={18} />
              <span>Create New</span>
            </button>
          )}

        </div>

        <div className="my-playlists-list">
          {albums.map((pl) => (
            <div key={pl._id} className="playlist-item glass" onClick={() => {
              setOpenAlbum(pl);
              navigate('/albumopen/' + pl._id);
            }}>
              <div className="pl-info">
                <div className="pl-icon-box">
                  <ListMusic size={24} color="var(--accent-blue)" />
                </div>
                <div className="pl-details">
                  <h4>{pl.title}</h4>
                  <div className="pl-meta">
                    <span>{pl.music.length} Songs</span>


                  </div>
                </div>
              </div>
              <div className="pl-actions">
                <button className="icon-btn hover-heart"><Heart size={20} /></button>
                <button className="icon-btn"><MoreVertical size={20} /></button>
                <button className="play-btn-small"><Play size={20} fill="white" /></button>
              </div>
            </div>
          ))}
        </div>


      </main>

      <style>{`
        .playlist-header-main {
           margin-bottom: 2.5rem;
        }

        .my-playlists-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 4rem;
        }

        .playlist-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          border-radius: 16px;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.03);
          cursor: pointer;
        }

        .playlist-item:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: scale(1.01);
          border-color: rgba(59, 130, 246, 0.2);
        }

        .pl-info {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .pl-icon-box {
          width: 50px;
          height: 50px;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pl-details h4 {
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
          font-weight: 600;
        }

        .pl-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .dot {
          opacity: 0.5;
        }

        .pl-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .icon-btn {
          background: transparent;
          color: var(--text-secondary);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .icon-btn:hover {
          color: white;
          background: rgba(255, 255, 255, 0.05);
        }

        .hover-heart:hover {
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
        }

        .play-btn-small {
          width: 44px;
          height: 44px;
          background: var(--accent-blue);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
          margin-left: 0.5rem;
        }

        .featured-section {
          margin-top: 2rem;
        }

        @media (max-width: 768px) {
          .playlist-item {
            padding: 0.75rem 1rem;
          }
          .pl-details h4 {
            font-size: 1rem;
          }
          .pl-icon-box {
            width: 40px;
            height: 40px;
          }
          .play-btn-small {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 540px) {
          .pl-actions {
            display: none;
          }
          /* Alternatively, just show the play button */
          .pl-actions .play-btn-small {
            display: flex;
          }
           .pl-actions .icon-btn {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default Playlist;
