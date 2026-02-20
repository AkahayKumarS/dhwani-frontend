import { useState, useEffect } from "react";
import { Search, LayoutGrid, List } from "lucide-react";
import SongRow from "@/components/SongRow";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { useLoading } from "@/hooks/useLoading";
import { toast } from "sonner";
import PageLoader from "@/components/PageLoader";

type Tab = "songs" | "artists" | "albums";

interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationInSeconds: number;
  coverColor?: string;
  coverArtUrl?: string | null;
  isLiked?: boolean;
}

export default function LibraryPage() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<Tab>("songs");
  const [gridView, setGridView] = useState(false);
  const { withLoading } = useLoading();
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [playlistModal, setPlaylistModal] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH SONGS ================= */

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const songsData = await api.getSongs();
        const favData = await api.getFavorites();
        const playlistsData = await api.getPlaylists();

        setSongs(songsData);
        setFavorites(favData.songIds || []);
        setPlaylists(playlistsData);
      } catch {
        toast.error("Failed to load library");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  /* ================= FILTER ================= */

  const filtered = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.artist.toLowerCase().includes(search.toLowerCase()) ||
      s.album?.toLowerCase().includes(search.toLowerCase()),
  );

  const artists = [...new Set(songs.map((s) => s.artist))];
  const albums = [...new Set(songs.map((s) => s.album))];

  /* ================= LIKE TOGGLE ================= */

  const toggleLike = async (songId: string) => {
    try {
      if (favorites.includes(songId)) {
        await api.unlikeSong(songId);
        setFavorites(favorites.filter((id) => id !== songId));
      } else {
        await api.likeSong(songId);
        setFavorites([...favorites, songId]);
      }
    } catch {
      toast.error("Failed to update favorite");
    }
  };

  const addToPlaylist = async (playlistId: string, songId: string) => {
    try {
      await api.addSongToPlaylist(playlistId, songId);
      toast.success("Added to playlist!");
      setPlaylistModal(null);
    } catch {
      toast.error("Failed to add to playlist");
    }
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-display font-bold">Library</h1>
          <button
            onClick={() => setGridView(!gridView)}
            className="p-2 text-muted-foreground hover:text-foreground"
          >
            {gridView ? <List size={20} /> : <LayoutGrid size={20} />}
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search songs, artists, albums..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-secondary rounded-xl pl-10 pr-4 py-3 text-sm"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-5">
          {(["songs", "artists", "albums"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-sm ${
                tab === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary"
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* SONGS TAB */}
        {tab === "songs" && (
          <>
            {loading ? (
              <PageLoader />
            ) : (
              <div className="glass-card overflow-hidden">
                {filtered.length === 0 ? (
                  <p className="p-6 text-center text-muted-foreground text-sm">
                    No songs found
                  </p>
                ) : (
                  filtered.map((song, i) => (
                    <motion.div
                      key={song.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                    >
                      <SongRow
                        song={{
                          ...song,
                          isLiked: favorites.includes(song.id),
                        }}
                        index={i + 1}
                        showIndex
                        showAddToPlaylist
                        onLike={() => toggleLike(song.id)}
                        onAddToPlaylist={() => setPlaylistModal(song.id)}
                      />
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </>
        )}

        {/* ARTISTS TAB */}
        {tab === "artists" && (
          <div className="space-y-2">
            {artists.map((artist) => {
              const first = songs.find((s) => s.artist === artist);
              const count = songs.filter((s) => s.artist === artist).length;

              return (
                <div key={artist} className="glass-card flex gap-3 p-3">
                  <div
                    className="w-10 h-10 rounded-full"
                    style={{ background: first?.coverColor || "#4CC9F0" }}
                  />
                  <div>
                    <p className="text-sm font-medium">{artist}</p>
                    <p className="text-xs text-muted-foreground">
                      {count} songs
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ALBUMS TAB */}
        {tab === "albums" && (
          <div className="grid grid-cols-2 gap-3">
            {albums.map((album) => {
              const first = songs.find((s) => s.album === album);
              const count = songs.filter((s) => s.album === album).length;

              return (
                <div key={album} className="glass-card p-4">
                  <div
                    className="w-full aspect-square rounded-lg mb-3"
                    style={{ background: first?.coverColor || "#4CC9F0" }}
                  />
                  <p className="text-sm font-medium truncate">{album}</p>
                  <p className="text-xs text-muted-foreground">{count} songs</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Playlist Modal */}
      {playlistModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-card rounded-2xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold mb-4">Add to Playlist</h3>

            {playlists.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No playlists available
              </p>
            ) : (
              <div className="space-y-2">
                {playlists.map((playlist) => (
                  <button
                    key={playlist.id}
                    onClick={() => addToPlaylist(playlist.id, playlistModal)}
                    className="w-full text-left px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/70 transition"
                  >
                    {playlist.name}
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={() => setPlaylistModal(null)}
              className="mt-4 w-full py-2 rounded-xl border"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
