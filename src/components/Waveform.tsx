import { usePlayer } from "@/contexts/PlayerContext";
import { motion } from "framer-motion";

export default function Waveform() {
  const { isPlaying } = usePlayer();
  const bars = 40;

  return (
    <div className="flex items-end justify-center gap-[2px] h-28 w-full px-4">
      {[...Array(bars)].map((_, i) => {
        // Create a more organic wave shape
        const center = bars / 2;
        const dist = Math.abs(i - center) / center;
        const baseHeight = Math.max(15, (1 - dist * dist) * 100);
        const variation = Math.sin(i * 1.2) * 15 + Math.cos(i * 0.7) * 10;
        const height = Math.min(100, Math.max(10, baseHeight + variation));

        return (
          <motion.div
            key={i}
            className="rounded-full bg-primary flex-1 max-w-[5px]"
            animate={{
              height: isPlaying
                ? [`${height * 0.3}%`, `${height}%`, `${height * 0.5}%`, `${height * 0.9}%`, `${height * 0.3}%`]
                : "12%",
              opacity: isPlaying ? [0.5, 1, 0.7, 0.9, 0.5] : 0.3,
            }}
            transition={{
              duration: isPlaying ? 1.2 + Math.random() * 0.8 : 0.5,
              repeat: isPlaying ? Infinity : 0,
              ease: "easeInOut",
              delay: i * 0.03,
            }}
          />
        );
      })}
    </div>
  );
}
