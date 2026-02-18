import { Play, Pause, Heart, Music, ListPlus } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { usePlayer } from "@/contexts/PlayerContext";
import { formatTime } from "@/data/mockData";

interface SongRowProps {
  song: {
    id: string;
    title: string;
    artist: string;
    album: string;
    durationInSeconds: number;
    coverColor?: string;
    coverArtUrl?: string | null;
    isLiked?: boolean;
  };
  index?: number;
  showIndex?: boolean;
  showAddToPlaylist?: boolean;
  onLike?: () => void;
  onAddToPlaylist?: () => void;
}

export default function SongRow({
  song,
  index,
  showIndex,
  showAddToPlaylist,
  onLike,
  onAddToPlaylist,
}: SongRowProps) {
  const {
    playSong,
    currentSong,
    isPlaying,
    togglePlay,
    toggleFavorite,
    isFavorite,
    playlists,
    addSongToPlaylist,
  } = usePlayer();

  const [showMenu, setShowMenu] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isActive = currentSong?.id === song.id;

  // ✅ USE PROP isLiked IF PROVIDED
  const liked =
    typeof song.isLiked === "boolean" ? song.isLiked : isFavorite(song.id);

  const handlePlay = () => {
    if (isActive) togglePlay();
    else
      playSong({
        ...song,
        duration: song.durationInSeconds,
      } as any);
  };

  const handleLike = () => {
    if (onLike) {
      onLike(); // 🔥 Library mode
    } else {
      toggleFavorite(song.id); // 🔥 Player mode fallback
    }
  };

  useEffect(() => {
    if (showMenu && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 200);
    }
  }, [showMenu]);

  return (
    <div
      className={`relative flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-secondary/50 group ${
        isActive ? "bg-primary/10" : ""
      }`}
    >
      {showIndex && (
        <span className="w-6 text-center text-xs text-muted-foreground font-medium">
          {isActive && isPlaying ? (
            <div className="flex items-center justify-center gap-[2px]">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="waveform-bar w-[3px] h-3" />
              ))}
            </div>
          ) : (
            index
          )}
        </span>
      )}

      {/* Play button */}
      <button onClick={handlePlay} className="relative flex-shrink-0">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: song.coverColor || "#4CC9F0" }}
        >
          <Music
            size={16}
            className="text-primary-foreground opacity-80 group-hover:opacity-0 transition-opacity"
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          {isActive && isPlaying ? (
            <Pause size={16} className="text-primary-foreground" />
          ) : (
            <Play size={16} className="text-primary-foreground ml-0.5" />
          )}
        </div>
      </button>

      {/* Song Info */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium truncate ${
            isActive ? "text-primary" : ""
          }`}
        >
          {song.title}
        </p>
        <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
      </div>

      {/* Add to Playlist */}
      {showAddToPlaylist && (
        <button
          ref={buttonRef}
          onClick={() =>
            onAddToPlaylist ? onAddToPlaylist() : setShowMenu(!showMenu)
          }
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-muted-foreground hover:text-primary"
        >
          <ListPlus size={16} />
        </button>
      )}

      {/* ❤️ LIKE BUTTON */}
      <button
        onClick={handleLike}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-1"
      >
        <Heart
          size={16}
          className={
            liked ? "fill-primary text-primary" : "text-muted-foreground"
          }
        />
      </button>

      {/* Duration */}
      <span className="text-xs text-muted-foreground w-10 text-right">
        {formatTime(song.durationInSeconds)}
      </span>

      {/* Playlist dropdown (PlayerContext fallback mode) */}
      {showMenu && !onAddToPlaylist && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowMenu(false)}
          />
          <div
            className={`absolute right-12 z-50 bg-card border border-border rounded-xl shadow-lg py-1 min-w-[180px] ${
              openUpward ? "bottom-full mb-1" : "top-full mt-1"
            }`}
          >
            <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Add to playlist
            </p>

            {playlists.length === 0 ? (
              <p className="px-3 py-2 text-xs text-muted-foreground">
                No playlists yet
              </p>
            ) : (
              playlists.map((pl) => {
                const alreadyIn = pl.songIds.includes(song.id);
                return (
                  <button
                    key={pl.id}
                    disabled={alreadyIn}
                    onClick={() => {
                      addSongToPlaylist(pl.id, song.id);
                      setShowMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2 transition-colors ${
                      alreadyIn
                        ? "text-muted-foreground/50 cursor-default"
                        : "hover:bg-secondary"
                    }`}
                  >
                    <div
                      className="w-3 h-3 rounded-sm"
                      style={{ background: pl.color }}
                    />
                    <span className="truncate">{pl.name}</span>
                  </button>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
}
