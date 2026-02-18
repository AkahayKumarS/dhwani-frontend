import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import {
  Song,
  songs as allSongs,
  defaultPlaylists,
  Playlist,
} from "@/data/mockData";

type RepeatMode = "off" | "all" | "one";

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  shuffle: boolean;
  repeat: RepeatMode;
  queue: Song[];
  favorites: Set<string>;
  playlists: Playlist[];
  theme: "light" | "dark";
}

interface PlayerContextType extends PlayerState {
  playSong: (song: Song) => void;
  togglePlay: () => void;
  nextSong: () => void;
  prevSong: () => void;
  setProgress: (p: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  addPlaylist: (name: string, color: string) => void;
  deletePlaylist: (id: string) => void;
  addSongToPlaylist: (playlistId: string, songId: string) => void;
  removeSongFromPlaylist: (playlistId: string, songId: string) => void;
  toggleTheme: () => void;
  allSongs: Song[];
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [favorites, setFavorites] = useState<Set<string>>(
    new Set(["1", "4", "8"]),
  );
  const [playlists, setPlaylists] = useState<Playlist[]>(defaultPlaylists);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("echovault-theme");
      if (saved === "light" || saved === "dark") return saved;
    }
    return "dark";
  });

  // Apply theme class
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("echovault-theme", theme);
  }, [theme]);

  const playSong = useCallback((song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    setProgress(0);
  }, []);

  const togglePlay = useCallback(() => setIsPlaying((p) => !p), []);

  const nextSong = useCallback(() => {
    if (!currentSong) return;
    const idx = allSongs.findIndex((s) => s.id === currentSong.id);
    const next = shuffle
      ? allSongs[Math.floor(Math.random() * allSongs.length)]
      : allSongs[(idx + 1) % allSongs.length];
    setCurrentSong(next);
    setProgress(0);
  }, [currentSong, shuffle]);

  const prevSong = useCallback(() => {
    if (!currentSong) return;
    const idx = allSongs.findIndex((s) => s.id === currentSong.id);
    const prev = allSongs[(idx - 1 + allSongs.length) % allSongs.length];
    setCurrentSong(prev);
    setProgress(0);
  }, [currentSong]);

  const toggleShuffle = useCallback(() => setShuffle((s) => !s), []);
  const cycleRepeat = useCallback(() => {
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.has(id),
    [favorites],
  );

  const addPlaylist = useCallback((name: string, color: string) => {
    setPlaylists((prev) => [
      ...prev,
      { id: `p${Date.now()}`, name, color, songIds: [] },
    ]);
  }, []);

  const deletePlaylist = useCallback((id: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addSongToPlaylist = useCallback(
    (playlistId: string, songId: string) => {
      setPlaylists((prev) =>
        prev.map((p) =>
          p.id === playlistId && !p.songIds.includes(songId)
            ? { ...p, songIds: [...p.songIds, songId] }
            : p,
        ),
      );
    },
    [],
  );

  const removeSongFromPlaylist = useCallback(
    (playlistId: string, songId: string) => {
      setPlaylists((prev) =>
        prev.map((p) =>
          p.id === playlistId
            ? { ...p, songIds: p.songIds.filter((s) => s !== songId) }
            : p,
        ),
      );
    },
    [],
  );

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        progress,
        shuffle,
        repeat,
        queue: allSongs,
        favorites,
        playlists,
        theme,
        playSong,
        togglePlay,
        nextSong,
        prevSong,
        setProgress,
        toggleShuffle,
        cycleRepeat,
        toggleFavorite,
        isFavorite,
        addPlaylist,
        deletePlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist,
        toggleTheme,
        allSongs,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
