import { createContext, useContext, useState, useEffect } from 'react';
import { backMusic } from './sound';

const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(
    localStorage.getItem('music') === 'on'
  );

  useEffect(() => {
    if (isPlaying) {
      backMusic.play();
    }
  }, []);

  const playMusic = () => {
    if (isPlaying) {
      backMusic.pause();
      localStorage.setItem('music', 'off');
    } else {
      backMusic.play();
      localStorage.setItem('music', 'on');
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <MusicContext.Provider value={{ isPlaying, playMusic }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => useContext(MusicContext);
