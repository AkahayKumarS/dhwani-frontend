import { useState, useEffect } from "react";
import { Plus, Music } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { useLoading } from "@/hooks/useLoading";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Play } from "lucide-react";
import { usePlayer } from "@/contexts/PlayerContext";

const presetColors = [
  "#FF4D8D",
  "#A3F7BF",
  "#4CC9F0",
  "#7B2EFF",
  "#FFB627",
  "#FF6B6B",
  "#00D9FF",
  "#7B68EE",
];

interface Playlist {
  id: string;
  name: string;
  color?: string;
  songIds: string[];
}

export default function PlaylistsPage() {
  const navigate = useNavigate();
  const { withLoading, loading } = useLoading();

  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(presetColors[0]);
  const [customColor, setCustomColor] = useState("#4CC9F0");
  const [useCustom, setUseCustom] = useState(false);
  const [open, setOpen] = useState(false);
  // const { playPlaylist } = usePlayer();
  const activeColor = useCustom ? customColor : newColor;

  /* ================= FETCH PLAYLISTS ================= */

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {
      const data = await withLoading(() => api.getPlaylists());
      setPlaylists(data);
    } catch {
      toast.error("Failed to load playlists");
    }
  };

  /* ================= CREATE PLAYLIST ================= */

  const handleCreate = async () => {
    if (!newName.trim()) {
      toast.error("Playlist name is required");
      return;
    }

    try {
      await withLoading(() =>
        api.createPlaylist({
          name: newName.trim(),
          color: activeColor,
        }),
      );

      toast.success("Playlist created successfully");

      await fetchPlaylists();

      setNewName("");
      setNewColor(presetColors[0]);
      setUseCustom(false);
      setOpen(false);
    } catch {
      toast.error("Failed to create playlist");
    }
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-display font-bold">Playlists</h1>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition">
                <Plus size={20} />
              </button>
            </DialogTrigger>

            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle className="font-display">New Playlist</DialogTitle>
              </DialogHeader>

              <div className="space-y-4 mt-2">
                {/* Name */}
                <input
                  type="text"
                  placeholder="Playlist name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-input rounded-xl px-4 py-3 text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary/30"
                />

                {/* Preview */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg"
                    style={{ background: activeColor }}
                  />
                  <span className="text-sm text-muted-foreground">Preview</span>
                </div>

                {/* Preset Colors */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Preset colors
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {presetColors.map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setNewColor(c);
                          setUseCustom(false);
                        }}
                        className={`w-8 h-8 rounded-full transition-transform ${
                          !useCustom && newColor === c
                            ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                            : ""
                        }`}
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>

                {/* Custom Color */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Custom color
                  </p>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={customColor}
                      onChange={(e) => {
                        setCustomColor(e.target.value);
                        setUseCustom(true);
                      }}
                      className="w-10 h-10 rounded-lg border-none cursor-pointer"
                    />
                    <span className="text-sm text-muted-foreground">
                      {customColor}
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  onClick={handleCreate}
                  disabled={loading}
                  className="w-full bg-primary text-primary-foreground rounded-xl py-3 text-sm font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? "Creating..." : "Create Playlist"}
                </button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Playlist List */}
        {playlists.length === 0 ? (
          <div className="text-center py-16">
            <Music
              size={48}
              className="mx-auto text-muted-foreground/30 mb-3"
            />
            <p className="text-muted-foreground text-sm">No playlists yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {playlists.map((pl, i) => (
              <motion.button
                key={pl.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate(`/playlists/${pl.id}`)}
                className="glass-card w-full flex items-center gap-4 p-4 text-left hover:scale-[1.01] transition-transform"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: pl.color || "#4CC9F0" }}
                >
                  <Music size={20} className="text-primary-foreground" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{pl.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {pl.songIds?.length || 0} songs
                  </p>
                </div>

                {/* ▶ PLAY BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // playPlaylist(pl.id);
                  }}
                  className="
                    w-10 h-10
                    rounded-full
                    bg-primary
                    text-primary-foreground
                    flex items-center justify-center
                    shadow-lg
                    hover:scale-105
                    active:scale-95
                    transition-all
                  "
                >
                  <Play size={18} className="ml-0.5" />
                </button>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
