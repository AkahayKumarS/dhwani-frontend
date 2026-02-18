import { Play, Pause, SkipForward, Music, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { usePlayer } from "@/contexts/PlayerContext";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function MiniPlayer() {
  const { currentSong, isPlaying, togglePlay, nextSong, progress } =
    usePlayer();

  const navigate = useNavigate();
  const location = useLocation();

  const [isHidden, setIsHidden] = useState(false);

  /* Reappear when new song plays */
  useEffect(() => {
    if (currentSong) {
      setIsHidden(false);
    }
  }, [currentSong?.id]);

  const hiddenRoutes = [
    "/now-playing",
    "/login",
    "/signup",
    "/forgot-password",
  ];

  if (!currentSong || isHidden || hiddenRoutes.includes(location.pathname))
    return null;

  const progressPercent =
    (progress / (currentSong.durationInSeconds || 1)) * 100;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        exit={{ y: 80 }}
        transition={{ type: "spring", damping: 25 }}
        className="fixed bottom-16 left-0 right-0 z-40 px-2"
      >
        <div
          className="glass-card-elevated mx-auto max-w-lg overflow-hidden cursor-pointer"
          onClick={() => navigate("/now-playing")}
        >
          {/* Progress bar */}
          <div className="h-0.5 bg-muted">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center gap-3 p-3">
            {/* Cover */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: currentSong.coverColor }}
            >
              <Music size={18} className="text-primary-foreground" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {currentSong.title}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {currentSong.artist}
              </p>
            </div>

            {/* Controls */}
            <div
              className="flex items-center gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Play / Pause */}
              <button
                onClick={togglePlay}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                {isPlaying ? (
                  <Pause size={16} />
                ) : (
                  <Play size={16} className="ml-0.5" />
                )}
              </button>

              {/* Next */}
              <button
                onClick={nextSong}
                className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <SkipForward size={18} />
              </button>

              {/* Hide Button (Improved Placement) */}
              <button
                onClick={() => setIsHidden(true)}
                className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
