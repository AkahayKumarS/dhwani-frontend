import { Play, Pause, Heart, Music, ListPlus, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { usePlayer } from "@/contexts/PlayerContext";
import { formatTime } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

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
  showRemove?: boolean;
  onRemove?: () => void;
  onLike?: () => void;
  onAddToPlaylist?: () => void;
}

export default function SongRow({
  song,
  index,
  showIndex,
  showAddToPlaylist,
  showRemove,
  onRemove,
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
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const isActive = currentSong?.id === song.id;

  // USE PROP isLiked IF PROVIDED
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
      onLike(); // Library mode
    } else {
      toggleFavorite(song.id); // Player mode fallback
    }
  };

  const handleRowClick = () => {
    if (isActive && isPlaying) {
      navigate("/now-playing");
    }
  };

  return (
    <div
      className={`relative flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-secondary/50 group ${
        isActive && isPlaying ? "bg-primary/10" : ""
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
      <div
        className={`flex-1 min-w-0 ${isActive && isPlaying ? "hover:cursor-pointer" : ""}`}
        onClick={handleRowClick}
      >
        <p
          className={`text-sm font-medium truncate ${
            isActive && isPlaying ? "text-primary" : ""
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

      {/* LIKE BUTTON */}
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

      {/* REMOVE BUTTON (Playlist Mode) */}
      {showRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="
      p-1
      text-muted-foreground
      hover:text-destructive
      sm:opacity-0
      sm:group-hover:opacity-100
      transition-opacity
    "
          title="Remove from playlist"
        >
          <X size={16} />
        </button>
      )}

      {/* Playlist dropdown (PlayerContext fallback mode) */}
      {showMenu && !onAddToPlaylist && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-50 bg-primary/20 backdrop-blur-sm"
            onClick={() => setShowMenu(false)}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4">
            <div
              onClick={(e) => e.stopPropagation()}
              className="
          w-full
          sm:max-w-md
          bg-card
          border border-border
          rounded-t-3xl sm:rounded-2xl
          shadow-2xl
          max-h-[80vh]
          flex flex-col
          overflow-hidden
          animate-in fade-in slide-in-from-bottom-5 duration-300
        "
            >
              {/* Accent Header */}
              <div className="bg-primary/10 border-b border-border p-6 pb-4">
                <h3 className="text-xl font-semibold text-foreground">
                  Add to Playlist
                </h3>
                <p className="text-sm text-muted-foreground mt-1 truncate">
                  {song.title} • {song.artist}
                </p>
              </div>

              {/* Playlist List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {playlists.length === 0 ? (
                  <div className="text-center py-10 text-muted-foreground text-sm">
                    No playlists available
                  </div>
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
                        className={`
                    w-full
                    flex items-center gap-4
                    px-4 py-3
                    rounded-xl
                    transition-all duration-200
                    ${
                      alreadyIn
                        ? "bg-primary/10 text-muted-foreground cursor-default"
                        : "bg-secondary hover:bg-primary/10 active:scale-[0.98]"
                    }
                  `}
                      >
                        {/* Playlist Color Indicator */}
                        <div
                          className="w-5 h-5 rounded-lg shadow-sm"
                          style={{ background: pl.color }}
                        />

                        {/* Playlist Info */}
                        <div className="flex-1 text-left">
                          <p className="text-sm font-medium text-foreground truncate">
                            {pl.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {pl.songIds.length} songs
                          </p>
                        </div>

                        {/* Status */}
                        {alreadyIn ? (
                          <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary text-primary-foreground">
                            Added
                          </span>
                        ) : (
                          <span className="text-xs text-primary font-medium">
                            Add
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-border">
                <button
                  onClick={() => setShowMenu(false)}
                  className="
              w-full
              py-3
              rounded-xl
              bg-secondary
              text-foreground
              hover:bg-primary/10
              transition
            "
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
