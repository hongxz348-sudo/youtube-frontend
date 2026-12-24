import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const PersistentPlayerContext = createContext(null);

export function PersistentPlayerProvider({ children }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resumePending, setResumePending] = useState(false);

  const activateVideo = useCallback((video) => {
    setActiveVideo((current) => {
      if (current?.id === video.id) return current;
      setCurrentTime(0);
      return video;
    });
  }, []);

  const clearPlayer = useCallback(() => {
    setActiveVideo(null);
    setCurrentTime(0);
    setIsPlaying(false);
    setResumePending(false);
  }, []);

  const value = useMemo(
    () => ({
      activeVideo,
      currentTime,
      isPlaying,
      resumePending,
      activateVideo,
      setCurrentTime,
      setIsPlaying,
      setResumePending,
      clearPlayer,
    }),
    [
      activeVideo,
      currentTime,
      isPlaying,
      resumePending,
      activateVideo,
      clearPlayer,
    ]
  );

  return (
    <PersistentPlayerContext.Provider value={value}>
      {children}
    </PersistentPlayerContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePersistentPlayer() {
  const context = useContext(PersistentPlayerContext);

  if (!context) {
    throw new Error(
      "usePersistentPlayer must be used inside PersistentPlayerProvider"
    );
  }

  return context;
}
