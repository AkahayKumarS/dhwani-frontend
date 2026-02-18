import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Search,
  Edit2,
  Trash2,
  Upload,
  X,
  Music,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";
import { useLoading } from "@/hooks/useLoading";
import { toast } from "sonner";

function formatDuration(s: number) {
  return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
}

interface SongForm {
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverColor: string;
  audioFile: File | null;
  coverFile: File | null;
}

interface BackendSong {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationInSeconds: number;
  filePath: string;
  coverArtUrl?: string | null;
  coverColor?: string | null;
}

const emptyForm: SongForm = {
  title: "",
  artist: "",
  album: "",
  duration: "",
  coverColor: "#4CC9F0",
  audioFile: null,
  coverFile: null,
};

export default function AdminSongs() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SongForm>(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [songs, setSongs] = useState<BackendSong[]>([]);
  const { loading, withLoading } = useLoading();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const data = await withLoading(() => api.getSongs());
        setSongs(data);
      } catch (error) {
        toast.error("Failed to load songs");
      }
    };

    fetchSongs();
  }, []);

  const filtered = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.artist.toLowerCase().includes(search.toLowerCase()),
  );

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (song: BackendSong) => {
    setForm({
      title: song.title,
      artist: song.artist,
      album: song.album,
      duration: String(song.durationInSeconds),
      coverColor: song.coverColor || "#4CC9F0",
      audioFile: null,
      coverFile: null,
    });

    setEditingId(song.id);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // if (!editingId && !form.audioFile) {
    //   toast.error("Please select an audio file");
    //   return;
    // }

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("artist", form.artist);
    formData.append("album", form.album);
    formData.append("durationInSeconds", form.duration);
    formData.append("coverColor", form.coverColor);

    if (form.audioFile) {
      formData.append("audio", form.audioFile);
    }

    try {
      if (editingId) {
        await withLoading(() => api.updateSong(editingId, formData));
        toast.success("Song updated successfully!");
      } else {
        await withLoading(() => api.addSong(formData));
        toast.success("Song added successfully!");
      }

      const updatedSongs = await api.getSongs();
      setSongs(updatedSongs);

      setShowForm(false);
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await withLoading(() => api.deleteSong(id));

      const updatedSongs = await api.getSongs();
      setSongs(updatedSongs);

      toast.success("Song deleted successfully");
      setDeleteConfirm(null);
    } catch (error) {
      toast.error("Failed to delete song");
    }
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <button
            onClick={() => navigate("/admin")}
            className="p-2 -ml-2 hover:bg-secondary rounded-xl transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-display font-bold flex-1">
            Song Management
          </h1>
          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus size={16} />
            Add Song
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search songs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-secondary rounded-xl pl-9 pr-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Song list */}
        <div className="space-y-2">
          {filtered.map((song) => (
            <div
              key={song.id}
              className="glass-card flex items-center gap-3 p-3"
            >
              <div className="w-11 h-11 rounded-lg flex-shrink-0 overflow-hidden">
                {song.coverArtUrl ? (
                  <img
                    src={song.coverArtUrl}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{ background: song.coverColor || "#4CC9F0" }}
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{song.title}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {song.artist} · {song.album} ·{" "}
                  {formatDuration(song.durationInSeconds)}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEdit(song)}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  onClick={() => setDeleteConfirm(song.id)}
                  className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-muted-foreground hover:text-destructive"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center px-4"
              onClick={() => setShowForm(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl max-h-[80vh] flex flex-col"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-5 border-b border-border">
                  <h2 className="text-lg font-bold font-display">
                    {editingId ? "Edit Song" : "Add New Song"}
                  </h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Modal Body — scrollable */}
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col flex-1 overflow-hidden"
                >
                  <div className="p-5 space-y-4 overflow-y-auto flex-1">
                    {/* Audio file upload */}
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">
                        Audio File
                      </label>
                      <label className="flex items-center gap-3 border-2 border-dashed border-border rounded-xl p-4 cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors">
                        <Upload size={20} className="text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {form.audioFile
                            ? form.audioFile.name
                            : "Choose MP3, WAV, FLAC..."}
                        </span>
                        <input
                          type="file"
                          accept="audio/*"
                          className="hidden"
                          onChange={(e) =>
                            setForm({
                              ...form,
                              audioFile: e.target.files?.[0] || null,
                            })
                          }
                        />
                      </label>
                    </div>

                    {/* Cover image */}
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">
                        Cover Image
                      </label>
                      <label className="flex items-center gap-3 border-2 border-dashed border-border rounded-xl p-4 cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors">
                        <Music size={20} className="text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {form.coverFile
                            ? form.coverFile.name
                            : "Choose cover art (JPG, PNG)"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            setForm({
                              ...form,
                              coverFile: e.target.files?.[0] || null,
                            })
                          }
                        />
                      </label>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-1.5 block">
                        Title
                      </label>
                      <input
                        required
                        value={form.title}
                        onChange={(e) =>
                          setForm({ ...form, title: e.target.value })
                        }
                        className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                        placeholder="Song title"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">
                          Artist
                        </label>
                        <input
                          required
                          value={form.artist}
                          onChange={(e) =>
                            setForm({ ...form, artist: e.target.value })
                          }
                          className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                          placeholder="Artist name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">
                          Album
                        </label>
                        <input
                          required
                          value={form.album}
                          onChange={(e) =>
                            setForm({ ...form, album: e.target.value })
                          }
                          className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                          placeholder="Album name"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">
                          Duration (sec)
                        </label>
                        <input
                          type="number"
                          required
                          value={form.duration}
                          onChange={(e) =>
                            setForm({ ...form, duration: e.target.value })
                          }
                          className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                          placeholder="e.g. 234"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">
                          Cover Color
                        </label>
                        <input
                          type="color"
                          value={form.coverColor || "#4CC9F0"}
                          onChange={(e) =>
                            setForm({ ...form, coverColor: e.target.value })
                          }
                          className="w-full h-[42px] rounded-xl border border-border cursor-pointer bg-input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer — always visible */}
                  <div className="p-5 border-t border-border flex gap-3">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 py-2.5 rounded-xl border border-border bg-background text-sm font-medium hover:bg-muted transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-all duration-200 text-sm disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {loading && (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      )}
                      {loading
                        ? editingId
                          ? "Updating..."
                          : "Uploading..."
                        : editingId
                          ? "Update Song"
                          : "Add Song"}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirm */}
        <AnimatePresence>
          {deleteConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center px-4"
              onClick={() => setDeleteConfirm(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-xl"
              >
                <h3 className="text-lg font-bold font-display mb-2">
                  Delete Song?
                </h3>
                <p className="text-sm text-muted-foreground mb-5">
                  This action cannot be undone. The song will be permanently
                  removed.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 py-2.5 rounded-xl border border-border bg-background text-sm font-medium hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(deleteConfirm)}
                    className="flex-1 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-medium hover:bg-destructive/90 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
