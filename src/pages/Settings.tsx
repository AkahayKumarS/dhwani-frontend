import {
  Sun,
  Moon,
  User,
  LogOut,
  ChevronRight,
  Volume2,
  Zap,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePlayer } from "@/contexts/PlayerContext";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import LogoutLoader from "@/components/LogoutLoader";

export default function SettingsPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme, shuffle, toggleShuffle, repeat, cycleRepeat } =
    usePlayer();
  const [autoPlay, setAutoPlay] = useState(true);
  const [audioQuality, setAudioQuality] = useState("320kbps");
  const [showQualityDropdown, setShowQualityDropdown] = useState(false);
  const [activeEq, setActiveEq] = useState("Flat");
  const [loggingOut, setLoggingOut] = useState(false);

  const qualityOptions = ["320kbps", "192kbps", "128kbps"];

  useEffect(() => {
    const loadSettings = async () => {
      const data = await api.settings();

      setAutoPlay(data.autoPlayNext ?? true);
      setAudioQuality(data.audioQuality ?? "320kbps");
      setActiveEq(data.equalizerPreset ?? "Flat");
    };

    loadSettings();
  }, []);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="min-h-screen pb-36 relative">
      {/* ─── Logout loader overlay ─── */}
      <LogoutLoader visible={loggingOut} />
      <div className="max-w-lg mx-auto px-4 pt-6">
        <h1 className="text-2xl font-display font-bold mb-6">Settings</h1>

        <div className="space-y-4">
          {/* Theme */}
          <div className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
              <span className="text-sm font-medium">Theme</span>
            </div>
            <button
              onClick={async () => {
                toggleTheme();
                await api.updateSettings({
                  theme: theme === "dark" ? "light" : "dark",
                });
              }}
              className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
                theme === "dark" ? "bg-primary" : "bg-muted"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-primary-foreground transition-transform ${
                  theme === "dark" ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Profile */}
          <button
            onClick={() => {
              navigate("/profile");
            }}
            className="glass-card w-full p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <User size={20} />
              <span className="text-sm font-medium">Profile</span>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </button>

          {/* Admin Panel */}
          {user?.isAdmin && (
            <button
              onClick={() => navigate("/admin")}
              className="glass-card w-full p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} className="text-primary" />
                <span className="text-sm font-medium">Admin Panel</span>
              </div>
              <ChevronRight size={18} className="text-muted-foreground" />
            </button>
          )}

          {/* Playback */}
          <div className="glass-card p-4 space-y-4 relative z-20">
            <div className="flex items-center gap-3 mb-1">
              <Volume2 size={20} />
              <span className="text-sm font-medium">Playback</span>
            </div>

            {/* Auto-play next */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Auto-play next
              </span>
              <button
                onClick={async () => {
                  const newValue = !autoPlay;
                  setAutoPlay(newValue);
                  await api.updateSettings({ autoPlayNext: newValue });
                }}
                className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
                  autoPlay ? "bg-primary" : "bg-muted"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-primary-foreground transition-transform ${
                    autoPlay ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Shuffle by default */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Shuffle by default
              </span>
              <button
                onClick={async () => {
                  toggleShuffle();
                  await api.updateSettings({ shuffleByDefault: !shuffle });
                }}
                className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
                  shuffle ? "bg-primary" : "bg-muted"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-primary-foreground transition-transform ${
                    shuffle ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Repeat mode */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Repeat Mode</span>
              <button
                onClick={async () => {
                  const next =
                    repeat === "off" ? "all" : repeat === "all" ? "one" : "off";

                  cycleRepeat();
                  await api.updateSettings({ repeatMode: next });
                }}
                className="text-sm font-medium text-primary capitalize"
              >
                {repeat}
              </button>
            </div>

            {/* Audio Quality */}
            <div className="flex items-center justify-between relative">
              <span className="text-sm text-muted-foreground">
                Audio Quality
              </span>

              <div className="relative">
                <button
                  onClick={() => setShowQualityDropdown(!showQualityDropdown)}
                  className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-lg text-sm font-medium"
                >
                  {audioQuality}
                  <ChevronDown size={14} />
                </button>

                {showQualityDropdown && (
                  <div className="absolute right-0 mt-2 z-[999] bg-card border border-border rounded-xl shadow-lg overflow-hidden min-w-[140px]">
                    {qualityOptions.map((q) => (
                      <button
                        key={q}
                        onClick={async () => {
                          setAudioQuality(q);
                          setShowQualityDropdown(false);
                          await api.updateSettings({ audioQuality: q });
                        }}
                        className={`w-full px-4 py-2 text-sm text-left hover:bg-secondary ${
                          audioQuality === q ? "text-primary font-medium" : ""
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Equalizer */}
          <div className="glass-card p-4">
            <div className="flex items-center gap-3 mb-3">
              <Zap size={20} />
              <span className="text-sm font-medium">Equalizer</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {["Flat", "Bass Boost", "Treble", "Vocal", "Club", "Jazz"].map(
                (preset) => (
                  <button
                    key={preset}
                    onClick={async () => {
                      setActiveEq(preset);
                      await api.updateSettings({ equalizerPreset: preset });
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      activeEq === preset
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-muted"
                    }`}
                  >
                    {preset}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* About */}
          <div className="glass-card p-4">
            <p className="text-xs text-muted-foreground">EchoVault v1.0.0</p>
            <p className="text-xs text-muted-foreground mt-1">
              Storage: 2.4 GB / 8 GB used
            </p>
          </div>

          {/* Sign Out */}
          <button
            onClick={() => {
              localStorage.removeItem("token");
              setLoggingOut(true);
              setTimeout(() => {
                localStorage.clear();
                window.location.href = "/";
              }, 2000);
            }}
            className="w-full p-4 flex items-center justify-center gap-3 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all duration-200 group"
          >
            <LogOut
              size={20}
              className="group-hover:rotate-12 transition-transform"
            />
            <span className="text-sm font-semibold">Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
