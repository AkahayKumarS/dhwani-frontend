import {
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Heart,
  Music,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePlayer } from "@/contexts/PlayerContext";
import Waveform from "@/components/Waveform";
import { motion } from "framer-motion";

function formatTime(seconds: number) {
  if (!seconds) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function NowPlaying() {
  const navigate = useNavigate();

  const {
    currentSong,
    isPlaying,
    togglePlay,
    nextSong,
    prevSong,
    progress,
    seek,
    shuffle,
    toggleShuffle,
    repeat,
    cycleRepeat,
    toggleFavorite,
    isFavorite,
  } = usePlayer();

  if (!currentSong) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center">
        <Music size={48} className="text-muted-foreground/30 mb-4" />
        <p className="text-muted-foreground text-sm mb-4">
          No song is currently playing
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-medium"
        >
          Go Home
        </button>
      </div>
    );
  }

  const progressPercent = (progress / currentSong.durationInSeconds) * 100;

  const RepeatIcon = repeat === "one" ? Repeat1 : Repeat;

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-50 bg-background flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-6 pb-2">
        <button onClick={() => navigate(-1)} className="text-muted-foreground">
          <ChevronDown size={28} />
        </button>

        <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
          Now Playing
        </span>

        <button onClick={() => toggleFavorite(currentSong.id)}>
          <Heart
            size={22}
            className={
              isFavorite(currentSong.id)
                ? "fill-primary text-primary"
                : "text-muted-foreground"
            }
          />
        </button>
      </div>

      {/* Album Art */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 gap-8">
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="w-56 h-56 rounded-full flex items-center justify-center shadow-2xl"
          style={{
            background: `conic-gradient(from 0deg, ${
              currentSong.coverColor || "#4CC9F0"
            }, hsl(var(--primary)), ${currentSong.coverColor || "#4CC9F0"})`,
          }}
        >
          <div className="w-20 h-20 rounded-full bg-background flex items-center justify-center">
            <Music size={32} className="text-primary" />
          </div>
        </motion.div>

        <Waveform />

        {/* Song Info */}
        <div className="text-center">
          <h2 className="text-xl font-display font-bold">
            {currentSong.title}
          </h2>
          <p className="text-muted-foreground mt-1">{currentSong.artist}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {currentSong.album}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="px-8 mb-4">
        <div
          className="h-1 bg-muted rounded-full overflow-hidden cursor-pointer"
          onClick={(e) => {
            const rect = (
              e.currentTarget as HTMLDivElement
            ).getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percent = clickX / rect.width;
            seek(percent * currentSong.durationInSeconds);
          }}
        >
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(currentSong.durationInSeconds)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 pb-16">
        <button
          onClick={toggleShuffle}
          className={`p-2 ${
            shuffle ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Shuffle size={20} />
        </button>

        <button onClick={prevSong} className="p-2 text-foreground">
          <SkipBack size={24} />
        </button>

        <button
          onClick={togglePlay}
          className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg"
          style={{ boxShadow: "0 0 30px hsl(var(--primary) / 0.4)" }}
        >
          {isPlaying ? (
            <Pause size={28} />
          ) : (
            <Play size={28} className="ml-1" />
          )}
        </button>

        <button onClick={nextSong} className="p-2 text-foreground">
          <SkipForward size={24} />
        </button>

        <button
          onClick={cycleRepeat}
          className={`p-2 ${
            repeat !== "off" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <RepeatIcon size={20} />
        </button>
      </div>
    </motion.div>
  );
}
