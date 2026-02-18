import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
  useEffect,
  useRef,
} from "react";
import { api } from "@/lib/api";

export type RepeatMode = "off" | "all" | "one";

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationInSeconds: number;
  filePath: string;
  coverColor?: string;
  coverArtUrl?: string | null;
}

export interface Playlist {
  id: string;
  name: string;
  color?: string;
  songIds: string[];
}

interface PlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  shuffle: boolean;
  repeat: RepeatMode;
  favorites: Set<string>;
  playlists: Playlist[];
  allSongs: Song[];
  theme: "light" | "dark";

  playSong: (song: Song) => void;
  togglePlay: () => void;
  nextSong: () => void;
  prevSong: () => void;
  seek: (time: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleFavorite: (id: string) => Promise<void>;
  isFavorite: (id: string) => boolean;
  addPlaylist: (name: string, color: string) => Promise<void>;
  deletePlaylist: (id: string) => Promise<void>;
  addSongToPlaylist: (playlistId: string, songId: string) => Promise<void>;
  removeSongFromPlaylist: (playlistId: string, songId: string) => Promise<void>;
  toggleTheme: () => void;
  refreshData: () => Promise<void>;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [allSongs, setAllSongs] = useState<Song[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("melo-theme");
    if (saved === "light" || saved === "dark") return saved;
    return "dark";
  });

  /* ================= THEME EFFECT ================= */

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("melo-theme", theme);
  }, [theme]);

  /* ================= INIT AUDIO ================= */

  useEffect(() => {
    audioRef.current = new Audio();

    const updateProgress = () => {
      if (audioRef.current) {
        setProgress(Math.floor(audioRef.current.currentTime));
      }
    };

    const handleEnded = () => {
      if (!audioRef.current) return;

      if (repeat === "one") {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        return;
      }

      // If repeat all OR shuffle → go next
      if (repeat === "all" || shuffle) {
        nextSong();
        return;
      }

      // Normal case: stop playback
      setIsPlaying(false);
      setProgress(0);
    };

    audioRef.current.addEventListener("timeupdate", updateProgress);
    audioRef.current.addEventListener("ended", handleEnded);

    return () => {
      audioRef.current?.removeEventListener("timeupdate", updateProgress);
      audioRef.current?.removeEventListener("ended", handleEnded);
    };
  }, [repeat]);

  /* ================= FETCH INITIAL DATA ================= */

  const refreshData = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const songs = await api.getSongs();
      const playlists = await api.getPlaylists();
      const fav = await api.getFavorites();

      setAllSongs(songs || []);
      setPlaylists(playlists || []);
      setFavorites(new Set(fav?.songIds || []));
    } catch (err) {
      console.error("Failed to refresh player data:", err);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  /* ================= AUDIO CONTROLS ================= */

  const playSong = useCallback(async (song: Song) => {
    if (!audioRef.current) return;

    setCurrentSong(song);
    audioRef.current.src = song.filePath;
    await audioRef.current.play();
    setIsPlaying(true);

    // Update recently played (non-blocking UX safe)
    try {
      const token = localStorage.getItem("token");
      if (token) {
        await api.addPlayHistory(song.id);
      }
    } catch (err) {
      console.error("History error:", err);
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying((p) => !p);
  }, [isPlaying]);

  const nextSong = useCallback(() => {
    if (!currentSong || allSongs.length === 0) return;

    const index = allSongs.findIndex((s) => s.id === currentSong.id);

    const next = shuffle
      ? allSongs[Math.floor(Math.random() * allSongs.length)]
      : allSongs[(index + 1) % allSongs.length];

    playSong(next);
  }, [currentSong, shuffle, allSongs, playSong]);

  const prevSong = useCallback(() => {
    if (!currentSong || allSongs.length === 0) return;

    const index = allSongs.findIndex((s) => s.id === currentSong.id);
    const prev = allSongs[(index - 1 + allSongs.length) % allSongs.length];

    playSong(prev);
  }, [currentSong, allSongs, playSong]);

  const seek = (time: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setProgress(time);
  };

  /* ================= FAVORITES ================= */

  const toggleFavorite = async (id: string) => {
    if (favorites.has(id)) {
      await api.unlikeSong(id);
      setFavorites((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } else {
      await api.likeSong(id);
      setFavorites((prev) => new Set(prev).add(id));
    }
  };

  const isFavorite = (id: string) => favorites.has(id);

  /* ================= PLAYLISTS ================= */

  const addPlaylist = async (name: string, color: string) => {
    const newPl = await api.createPlaylist({ name, color });
    setPlaylists((prev) => [newPl, ...prev]);
  };

  const deletePlaylist = async (id: string) => {
    await api.deletePlaylist(id);
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  };

  const addSongToPlaylist = async (playlistId: string, songId: string) => {
    const updated = await api.addSongToPlaylist(playlistId, songId);
    setPlaylists((prev) =>
      prev.map((p) => (p.id === playlistId ? updated : p)),
    );
  };

  const removeSongFromPlaylist = async (playlistId: string, songId: string) => {
    const updated = await api.removeSongFromPlaylist(playlistId, songId);
    setPlaylists((prev) =>
      prev.map((p) => (p.id === playlistId ? updated : p)),
    );
  };

  /* ================= UI CONTROLS ================= */

  const toggleShuffle = () => setShuffle((s) => !s);

  const cycleRepeat = () =>
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  /* ================= PROVIDER ================= */

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        progress,
        shuffle,
        repeat,
        favorites,
        playlists,
        allSongs,
        theme,
        playSong,
        togglePlay,
        nextSong,
        prevSong,
        seek,
        toggleShuffle,
        cycleRepeat,
        toggleFavorite,
        isFavorite,
        addPlaylist,
        deletePlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist,
        toggleTheme,
        refreshData,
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
