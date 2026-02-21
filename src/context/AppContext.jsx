import { createContext, useRef, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Auth State
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        try {
            return savedUser ? JSON.parse(savedUser) : null;
        } catch (e) {
            return null;
        }
    });
    const [isLogin, setIsLogin] = useState(!!localStorage.getItem('token'));

    // Music Player State
    const [currentTrack, setCurrentTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(new Audio());

    const [openAlbum , setOpenAlbum] = useState(null)

    

    // Play a song directly using the ref
    const playSong = (song) => {
        const audio = audioRef.current;
        if (currentTrack?._id === song._id) {
            // Same song - toggle play/pause
            if (audio.paused) {
                audio.play();
                setIsPlaying(true);
            } else {
                audio.pause();
                setIsPlaying(false);
            }
        } else {
            // New song - load and play
            audio.src = song.uri;
            audio.load();
            audio.play();
            setCurrentTrack(song);
            setIsPlaying(true);
        }
    };

    // Toggle play/pause for current track
    const togglePlay = () => {
        const audio = audioRef.current;
        if (!currentTrack) return;
        if (audio.paused) {
            audio.play();
            setIsPlaying(true);
        } else {
            audio.pause();
            setIsPlaying(false);
        }
    };

    return (
        <AppContext.Provider value={{
            isLogin, setIsLogin,
            user, setUser,
            token, setToken,
            currentTrack, setCurrentTrack,
            isPlaying, setIsPlaying,
            audioRef, playSong, togglePlay ,
            openAlbum , setOpenAlbum 
        }}>
            {children}
        </AppContext.Provider>
    );
};