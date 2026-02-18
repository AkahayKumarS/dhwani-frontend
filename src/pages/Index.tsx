import {
  Library as LibraryIcon,
  Upload,
  Music,
  ChevronRight,
  Headphones,
  Sparkles,
  Settings,
  Disc3,
  TrendingUp,
  Clock,
  Heart,
  LogOut,
  PlayCircle,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePlayer } from "@/contexts/PlayerContext";
import SongRow from "@/components/SongRow";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import LogoutLoader from "@/components/LogoutLoader";
import dhwaniLogo from "@/assets/dhwani-logo.png";

/* ─────────────── Empty State Component ─────────────── */
function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card p-8 flex flex-col items-center text-center gap-4"
    >
      {/* Animated icon ring */}
      <div className="relative">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-primary/20 blur-lg"
        />
        <div className="relative w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Icon size={28} className="text-primary" />
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground mb-1">{title}</p>
        <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
          {description}
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={onAction}
        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20 hover:bg-primary/20 transition-colors"
      >
        <Plus size={12} />
        {actionLabel}
      </motion.button>
    </motion.div>
  );
}

/* ─────────────── Playlist Empty Grid ─────────────── */
function PlaylistEmptyGrid({ onAction }: { onAction: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card p-6 flex flex-col items-center text-center gap-4"
    >
      <div className="grid grid-cols-2 gap-2 mb-1">
        {(
          [
            "bg-primary",
            "bg-accent/70",
            "bg-destructive/80",
            "bg-secondary-foreground/60",
          ] as const
        ).map((colorClass, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.07 }}
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}
          >
            <Music size={18} className="text-primary-foreground opacity-80" />
          </motion.div>
        ))}
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground mb-1">
          No playlists yet
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
          Create your first playlist to organise your music just the way you
          like it.
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={onAction}
        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20 hover:bg-primary/20 transition-colors"
      >
        <Plus size={12} />
        Create Playlist
      </motion.button>
    </motion.div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { allSongs, playlists, favorites, toggleTheme, theme, refreshData } =
    usePlayer();
  const [recentSongs, setRecentSongs] = useState<any[]>([]);
  const [loggingOut, setLoggingOut] = useState(false);

  /* ================= LOAD RECENT HISTORY ================= */

  useEffect(() => {
    refreshData();

    const loadRecent = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const history = await api.getPlayHistory();

        if (Array.isArray(history)) {
          setRecentSongs(history);
        } else {
          setRecentSongs([]);
        }
      } catch (err) {
        console.error("Failed to load recent history", err);
        setRecentSongs([]);
      }
    };

    loadRecent();
  }, []);

  /* ================= LOAD USER SETTINGS ================= */

  useEffect(() => {
    const loadSettings = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const data = await api.settings();

        if (data.theme && data.theme !== theme) {
          toggleTheme();
        }
      } catch (err) {
        console.error("Failed to load settings");
      }
    };

    loadSettings();

    window.addEventListener("storage", loadSettings);
    return () => window.removeEventListener("storage", loadSettings);
  }, [theme]);

  /* ─── Logout handler ─── */
  const handleLogout = () => {
    localStorage.removeItem("token");
    setLoggingOut(true);
    setTimeout(() => {
      localStorage.clear();
      window.location.href = "/login";
    }, 2000);
  };

  /* ================= COMPUTED VALUES ================= */

  const featuredPlaylists = playlists.slice(0, 4);

  const totalDuration = allSongs.reduce(
    (acc, s) => acc + s.durationInSeconds,
    0,
  );

  const totalHours = Math.floor(totalDuration / 3600);
  const totalMinutes = Math.floor((totalDuration % 3600) / 60);

  return (
    <div className="min-h-screen pb-36">
      {/* Hero */}
      {/* ─── Logout loader overlay ─── */}
      <LogoutLoader visible={loggingOut} />
      <div className="relative overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_hsl(193_86%_70%_/_0.4),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_hsl(260_70%_60%_/_0.25),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_80%,_hsl(340_70%_55%_/_0.15),_transparent_40%)]" />

        {/* Mesh grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [-15, 15, -15], x: [-8, 8, -8], scale: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-8 right-8 w-48 h-48 rounded-full bg-primary-foreground/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [12, -12, 12], x: [6, -6, 6] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-4 left-4 w-36 h-36 rounded-full bg-primary-foreground/8 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-primary-foreground/5 blur-2xl"
        />

        <div className="relative z-10 px-6 pt-10 pb-10">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-8 max-w-lg mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="flex items-center gap-2">
                <img
                  src={dhwaniLogo}
                  alt="Dhwani APP Logo"
                  className="w-9 h-9 object-contain drop-shadow-lg"
                />
                <span className="text-primary-foreground text-sm font-bold tracking-wide">
                  Dhwani APP
                </span>
              </div>
            </motion.div>
            {/* Right actions */}
            <div className="flex items-center gap-2">
              <motion.button
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                onClick={() => navigate("/settings")}
                className="p-2.5 rounded-full bg-primary-foreground/15 backdrop-blur-md hover:bg-primary-foreground/25 transition-colors"
                title="Settings"
              >
                <Settings size={16} className="text-primary-foreground" />
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                onClick={handleLogout}
                className="p-2.5 rounded-full bg-primary-foreground/15 backdrop-blur-md hover:bg-red-500/30 transition-colors group"
                title="Log out"
              >
                <LogOut
                  size={16}
                  className="text-primary-foreground group-hover:text-red-200 transition-colors"
                />
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-1.5 bg-primary-foreground/15 backdrop-blur-sm px-3 py-1 rounded-full mb-3"
            >
              <Sparkles size={11} className="text-primary-foreground/90" />
              <span className="text-primary-foreground/80 text-[10px] font-semibold uppercase tracking-[0.15em]">
                Feel the Rhythm of Life
              </span>
            </motion.div>

            {/* Main heading */}
            <h1 className="text-3xl font-display font-bold text-primary-foreground tracking-tight leading-tight mb-1">
              Your Music,{" "}
              <span className="relative">
                Your Way
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-foreground/40 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                />
              </span>
            </h1>

            <p className="text-primary-foreground/55 text-sm max-w-[260px] leading-relaxed mb-6">
              Discover, organize, and enjoy your collection like never before.
            </p>

            {/* CTAs */}
            <div className="flex gap-3 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/library")}
                className="flex items-center gap-2 bg-primary-foreground text-primary px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-primary-foreground/20"
              >
                <LibraryIcon size={15} />
                My Library
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/upload")}
                className="flex items-center gap-2 bg-primary-foreground/15 backdrop-blur-sm text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium border border-primary-foreground/20"
              >
                <Upload size={15} />
                Upload
              </motion.button>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { value: allSongs.length, label: "Songs", icon: Music },
                { value: playlists.length, label: "Playlists", icon: Disc3 },
                { value: favorites.size, label: "Favorites", icon: Heart },
                {
                  value: `${totalHours > 0 ? totalHours + "h " : ""}${totalMinutes}m`,
                  label: "Duration",
                  icon: Clock,
                },
              ].map(({ value, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 text-center border border-primary-foreground/10"
                >
                  <Icon
                    size={14}
                    className="mx-auto mb-1.5 text-primary-foreground/70"
                  />
                  <p className="text-lg font-display font-bold text-primary-foreground leading-none">
                    {value}
                  </p>
                  <p className="text-primary-foreground/40 text-[9px] font-medium uppercase tracking-wider mt-1">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 right-0 h-6 bg-background rounded-t-[2rem]" />
      </div>

      <div className="max-w-lg mx-auto px-4 mt-2 space-y-8">
        {/* Quick Actions */}
        <section>
          <div className="grid grid-cols-3 gap-2">
            {[
              {
                icon: TrendingUp,
                label: "Trending",
                color: "hsl(340 70% 55%)",
                action: () => navigate("/library"),
              },
              {
                icon: Heart,
                label: "Favorites",
                color: "hsl(0 75% 55%)",
                action: () => navigate("/library"),
              },
              {
                icon: Clock,
                label: "Recent",
                color: "hsl(260 70% 60%)",
                action: () => navigate("/library"),
              },
            ].map(({ icon: Icon, label, color, action }, i) => (
              <motion.button
                key={label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                onClick={action}
                className="glass-card p-3 flex items-center gap-2 hover:scale-[1.02] transition-transform"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: color }}
                >
                  <Icon size={14} className="text-primary-foreground" />
                </div>
                <span className="text-xs font-medium truncate">{label}</span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Featured Playlists */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-display font-semibold">
              Featured Playlists
            </h2>
            {featuredPlaylists.length > 0 && (
              <button
                onClick={() => navigate("/playlists")}
                className="text-xs text-primary flex items-center gap-0.5"
              >
                See all <ChevronRight size={14} />
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {featuredPlaylists.length === 0 ? (
              <PlaylistEmptyGrid
                key="empty-playlists"
                onAction={() => navigate("/playlists")}
              />
            ) : (
              <motion.div
                key="playlist-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 gap-3"
              >
                {featuredPlaylists.map((pl, i) => (
                  <motion.button
                    key={pl.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => navigate(`/playlists/${pl.id}`)}
                    className="glass-card p-4 text-left hover:scale-[1.02] transition-transform"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                      style={{ background: pl.color }}
                    >
                      <Music size={18} className="text-white" />
                    </div>
                    <p className="text-sm font-medium truncate">{pl.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {pl.songIds.length} songs
                    </p>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Recently Played */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-display font-semibold">
              Recently Played
            </h2>
            {recentSongs.length > 0 && (
              <button
                onClick={() => navigate("/library")}
                className="text-xs text-primary flex items-center gap-0.5"
              >
                See all <ChevronRight size={14} />
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {recentSongs.length === 0 ? (
              <EmptyState
                key="empty-recent"
                icon={PlayCircle}
                title="Nothing played yet"
                description="Songs you listen to will appear here so you can easily pick up where you left off."
                actionLabel="Browse Library"
                onAction={() => navigate("/library")}
                delay={0.1}
              />
            ) : (
              <motion.div
                key="recent-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card overflow-hidden"
              >
                {recentSongs.map((song, i) => (
                  <SongRow key={song.id} song={song} index={i + 1} showIndex />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
