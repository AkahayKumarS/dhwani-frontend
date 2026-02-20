import { motion } from "framer-motion";

export default function ProfileLoader() {
  return (
    <div className="max-w-lg mx-auto px-4 pt-6 animate-pulse">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-6 h-6 bg-secondary rounded" />
        <div className="h-6 w-24 bg-secondary rounded" />
      </div>

      {/* Avatar Section */}
      <div className="flex flex-col items-center mb-8">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-20 h-20 rounded-full bg-secondary mb-4"
        />

        <div className="h-4 w-32 bg-secondary rounded mb-2" />
        <div className="h-3 w-40 bg-secondary rounded mb-1" />
        <div className="h-3 w-24 bg-secondary rounded" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="glass-card p-4 text-center space-y-2">
            <div className="h-5 w-5 mx-auto bg-secondary rounded" />
            <div className="h-4 w-8 mx-auto bg-secondary rounded" />
            <div className="h-3 w-12 mx-auto bg-secondary rounded" />
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="glass-card h-12 w-full rounded-xl bg-secondary"
          />
        ))}
      </div>
    </div>
  );
}
