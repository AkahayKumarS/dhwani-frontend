import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Trash2, Music, X, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SongRow from "@/components/SongRow";
import { api } from "@/lib/api";
import { useLoading } from "@/hooks/useLoading";
import { toast } from "sonner";

interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationInSeconds: number;
  coverColor?: string;
  coverArtUrl?: string | null;
}

interface Playlist {
  id: string;
  name: string;
  color?: string;
  songIds: string[];
}

export default function PlaylistDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { withLoading } = useLoading();

  const [playlist, setPlaylist] = useState<Playlist | null>(null);
  const [allSongs, setAllSongs] = useState<Song[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const [playlistsData, songsData, favData] = await Promise.all([
          api.getPlaylists(),
          api.getSongs(),
          api.getFavorites(),
        ]);

        const found = playlistsData.find((p: Playlist) => p.id === id);
        setPlaylist(found || null);
        setAllSongs(songsData);
        setFavorites(favData.songIds || []);
      } catch {
        toast.error("Failed to load playlist");
      }
    };

    fetchData();
  }, [id]);

  if (!playlist) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        Playlist not found
      </div>
    );
  }

  const songs = playlist.songIds
    .map((sid) => allSongs.find((s) => s.id === sid))
    .filter(Boolean) as Song[];

  /* ================= LIKE ================= */

  const toggleLike = async (songId: string) => {
    try {
      if (favorites.includes(songId)) {
        await api.unlikeSong(songId);
        setFavorites((prev) => prev.filter((id) => id !== songId));
      } else {
        await api.likeSong(songId);
        setFavorites((prev) => [...prev, songId]);
      }
    } catch {
      toast.error("Failed to update favorite");
    }
  };

  /* ================= REMOVE SONG ================= */

  const removeSong = async (songId: string) => {
    try {
      await withLoading(() => api.removeSongFromPlaylist(playlist.id, songId));

      setPlaylist((prev) =>
        prev
          ? {
              ...prev,
              songIds: prev.songIds.filter((id) => id !== songId),
            }
          : null,
      );

      toast.success("Removed from playlist");
    } catch {
      toast.error("Failed to remove song");
    }
  };

  /* ================= DELETE PLAYLIST ================= */

  const handleDeletePlaylist = async () => {
    try {
      await withLoading(() => api.deletePlaylist(playlist.id));
      toast.success("Playlist deleted");
      navigate("/playlists");
    } catch {
      toast.error("Failed to delete playlist");
    }
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/playlists")}
            className="text-muted-foreground"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex-1">
            <h1 className="text-xl font-display font-bold">{playlist.name}</h1>
            <p className="text-sm text-muted-foreground">
              {songs.length} songs
            </p>
          </div>

          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {/* Color Bar */}
        <div
          className="w-full h-1 rounded-full mb-6"
          style={{ background: playlist.color || "#4CC9F0" }}
        />

        {/* Songs */}
        {songs.length === 0 ? (
          <div className="text-center py-12">
            <Music
              size={48}
              className="mx-auto text-muted-foreground/30 mb-3"
            />
            <p className="text-muted-foreground text-sm">No songs yet</p>
          </div>
        ) : (
          <div className="glass-card overflow-hidden">
            {songs.map((song, i) => (
              <div key={song.id} className="flex items-center px-2 sm:px-3">
                {/* Important: min-w-0 prevents overflow */}
                <div className="flex-1 min-w-0">
                  <SongRow
                    song={{
                      ...song,
                      isLiked: favorites.includes(song.id),
                    }}
                    index={i + 1}
                    showIndex
                    onLike={() => toggleLike(song.id)}
                  />
                </div>

                {/* Always visible on mobile, hover-only on desktop */}
                <button
                  onClick={() => removeSong(song.id)}
                  className="
                    p-2
                    text-muted-foreground
                    hover:text-destructive
                    sm:opacity-0 sm:group-hover:opacity-100
                    transition
                  "
                  title="Remove from playlist"
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center px-6"
            onClick={() => setShowDeleteConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-card border border-border rounded-2xl p-6 space-y-4 shadow-xl"
            >
              <div className="text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                  <AlertTriangle size={24} className="text-destructive" />
                </div>

                <h3 className="text-lg font-display font-semibold">
                  Delete Playlist?
                </h3>

                <p className="text-sm text-muted-foreground">
                  This action cannot be undone.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-secondary"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDeletePlaylist}
                  className="flex-1 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
