import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Music, LayoutGrid, Users, LogIn, UserPlus, Menu, X, LogOut, User as UserIcon, Plus } from 'lucide-react';
import { AppContext } from '../context/AppContext';

function Navbar() {
  const navigate = useNavigate();
  const { isLogin, user, setIsLogin, setUser, setToken } = useContext(AppContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsLogin(false);
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/home');
  };

  return (
    <nav className="navbar-container glass">
      <div className="navbar-content">
        {/* Logo Section */}
        <div className="navbar-logo" onClick={() => navigate('/home')}>
          <div className="logo-icon-bg">
            <Music size={24} color="white" />
          </div>
          <h1>FreeTify</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <Link to="/home" className="nav-link">
            <LayoutGrid size={20} />
            <span>Discover</span>
          </Link>
          <Link to="/playlists" className="nav-link">
            <Music size={20} />
            <span>Playlists</span>
          </Link>
          <Link to="/creators" className="nav-link">
            <Users size={20} />
            <span>Creators</span>
          </Link>
          {isLogin && user?.role === 'artist' && (
            <Link to="/createplaylist" className="nav-link">
              <Plus size={20} />
              <span>Create</span>
            </Link>
          )}
        </div>

        {/* Search Bar */}
        <div className="navbar-search">
          <div className="search-wrapper">
            <Search className="search-icon" size={18} />
            <input type="text" placeholder="Search songs, artists, albums..." />
          </div>
        </div>

        {/* Auth Buttons / User Profile */}
        <div className="navbar-auth">
          {isLogin ? (
            <div className="user-profile">
              <div className="user-info">
                <UserIcon size={18} />
                <span>{user?.username || 'User'}</span>
              </div>
              <button className="btn-logout" onClick={handleLogout} title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <>
              <button className="btn-secondary" onClick={() => navigate('/login')}>
                <LogIn size={18} />
                <span>Sign In</span>
              </button>
              <button className="btn-primary" onClick={() => navigate('/register')}>
                <UserPlus size={18} />
                <span>Sign Up</span>
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <div className="mobile-sidebar glass active">
          <div className="mobile-sidebar-header">
            <div className="navbar-logo" onClick={() => { navigate('/home'); setIsMenuOpen(false); }}>
              <div className="logo-icon-bg">
                <Music size={24} color="white" />
              </div>
              <h1>FreeTify</h1>
            </div>
            <button className="close-btn" onClick={() => setIsMenuOpen(false)}>
              <X size={28} />
            </button>
          </div>

          <div className="mobile-search">
            <div className="search-wrapper">
              <Search className="search-icon" size={18} />
              <input type="text" placeholder="Search..." />
            </div>
          </div>

          <div className="mobile-nav-links">
            <Link to="/home" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              <LayoutGrid size={20} />
              <span>Discover</span>
            </Link>
            <Link to="/playlists" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              <Music size={20} />
              <span>Playlists</span>
            </Link>
            <Link to="/creators" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              <Users size={20} />
              <span>Creators</span>
            </Link>
            {isLogin && user?.role === 'artist' && (
              <Link to="/createplaylist" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                <Plus size={20} />
                <span>Create</span>
              </Link>
            )}
          </div>

          <div className="mobile-auth-footer">
            {isLogin ? (
              <div className="mobile-user-actions">
                <div className="user-info">
                  <UserIcon size={20} />
                  <span>{user?.username}</span>
                </div>
                <button className="btn-logout-mobile" onClick={() => { handleLogout(); setIsMenuOpen(false); }}>
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="mobile-auth-buttons">
                <button className="btn-secondary w-full" onClick={() => { navigate('/login'); setIsMenuOpen(false); }}>
                  <LogIn size={20} />
                  <span>Sign In</span>
                </button>
                <button className="btn-primary w-full" onClick={() => { navigate('/register'); setIsMenuOpen(false); }}>
                  <UserPlus size={20} />
                  <span>Sign Up</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CSS for Navbar & Mobile Sidebar */}
      <style>{`
        .navbar-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--nav-height);
          z-index: 1000;
          padding: 0 2rem;
          display: flex;
          align-items: center;
        }

        .navbar-content {
          display: flex;
          align-items: center;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          gap: 2rem;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .logo-icon-bg {
          background: linear-gradient(135deg, var(--accent-blue), var(--accent-blue-dark));
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }

        .navbar-logo h1 {
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: -0.5px;
          background: linear-gradient(to right, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .navbar-links {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          color: var(--text-secondary);
          font-weight: 500;
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .navbar-search {
          flex: 1;
          max-width: 400px;
        }

        .search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          color: var(--text-secondary);
        }

        .search-wrapper input {
          width: 100%;
          padding: 0.6rem 1rem 0.6rem 2.5rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: white;
          font-size: 0.875rem;
          transition: all 0.3s ease;
        }

        .search-wrapper input:focus {
          border-color: var(--accent-blue);
          background: rgba(255, 255, 255, 0.1);
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
        }

        .navbar-auth {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 0.4rem 0.5rem 0.4rem 1rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: white;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .btn-logout {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          border: none;
          cursor: pointer;
        }

        .btn-logout:hover {
          background: #ef4444;
          color: white;
          transform: scale(1.1);
        }

        .btn-primary {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--accent-blue);
          color: white;
          padding: 0.6rem 1.25rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.875rem;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
          border: none;
          cursor: pointer;
        }

        .btn-primary:hover {
          background: #2563eb;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(59, 130, 246, 0.4);
        }

        .btn-secondary {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          color: var(--text-primary);
          padding: 0.6rem 1.25rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.875rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .mobile-toggle {
          display: none;
          color: white;
          background: transparent;
          border: none;
          cursor: pointer;
        }

        /* Mobile Sidebar Styles */
        .mobile-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 85%;
          max-width: 350px;
          z-index: 2100;
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          background: rgba(13, 17, 23, 0.98);
          backdrop-filter: blur(20px);
          box-shadow: 10px 0 30px rgba(0, 0, 0, 0.5);
          animation: slideIn 0.3s ease-out;
          border-right: 1px solid rgba(255, 255, 255, 0.05);
        }

        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }

        .mobile-sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .close-btn {
          background: rgba(255, 255, 255, 0.05);
          color: white;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: rotate(90deg);
        }

        .mobile-search {
          margin-bottom: 2rem;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 1.1rem;
          font-weight: 500;
          padding: 1rem;
          border-radius: 12px;
          transition: all 0.2s;
        }

        .mobile-nav-link:hover, .mobile-nav-link.active {
          color: white;
          background: rgba(59, 130, 246, 0.1);
          border-left: 3px solid var(--accent-blue);
        }

        .mobile-auth-footer {
          margin-top: auto;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .mobile-user-actions {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .btn-logout-mobile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          padding: 1rem;
          border-radius: 12px;
          font-weight: 600;
          border: none;
          width: 100%;
          cursor: pointer;
        }

        .mobile-auth-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .w-full { width: 100%; }

        @media (max-width: 1024px) {
          .navbar-links, .navbar-search, .navbar-auth {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
          .navbar-content {
            justify-content: space-between;
          }
          .navbar-container {
            padding: 0 1rem;
          }
        }
      `}</style>
    </nav>
  );
}

export default Navbar;