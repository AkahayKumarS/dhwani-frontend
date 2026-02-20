import { motion } from "framer-motion";

export default function PageLoader() {
  return (
    <div className="space-y-3">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          className="glass-card p-4 flex items-center gap-3"
        >
          {/* Cover placeholder */}
          <div className="w-12 h-12 rounded-lg bg-secondary animate-pulse" />

          {/* Text placeholders */}
          <div className="flex-1 space-y-2">
            <div className="h-3 w-2/3 bg-secondary rounded animate-pulse" />
            <div className="h-3 w-1/3 bg-secondary rounded animate-pulse" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
