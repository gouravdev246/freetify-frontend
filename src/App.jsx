import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Playlist from "./components/Playlist";
import MusicPlayer from "./components/MusicPlayer";
import SongCreate from "./components/SongCreate";
import AlbumOpen from "./components/AlbumOpen";
import CreatePlaylist from "./components/CreatePlaysit";

function App() {
  return (
    <div className="app-root">
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/playlists" element={<Playlist />} />
          <Route path="/creators" element={<SongCreate />} />
          <Route path="/albumopen/:playlistID" element={<AlbumOpen />} />
          <Route path='/createplaylist' element={<CreatePlaylist />} />
        </Routes>
        <MusicPlayer />
      </Router>
    </div>
  )
}
export default App;