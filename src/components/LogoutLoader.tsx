import { motion, AnimatePresence } from "framer-motion";
import { Headphones, LogOut } from "lucide-react";

interface LogoutLoaderProps {
  visible: boolean;
}

/**
 * Full-screen logout loader.
 *
 * Usage in your component:
 *   const [loggingOut, setLoggingOut] = useState(false);
 *
 *   const handleLogout = () => {
 *     setLoggingOut(true);
 *     setTimeout(() => {
 *       localStorage.clear();
 *       window.location.href = "/login";
 *     }, 3000);
 *   };
 *
 *   return (
 *     <>
 *       <LogoutLoader visible={loggingOut} />
 *       ...rest of your JSX...
 *     </>
 *   );
 */
export default function LogoutLoader({ visible }: LogoutLoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="logout-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* ── Gradient background matching the hero ── */}
          <div className="absolute inset-0 gradient-hero" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_hsl(193_86%_70%_/_0.45),_transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_hsl(260_70%_60%_/_0.3),_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_80%,_hsl(340_70%_55%_/_0.2),_transparent_45%)]" />

          {/* Mesh grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(hsl(0 0% 100%) 1px, transparent 1px),
                                linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Floating ambient orbs */}
          <motion.div
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 right-12 w-56 h-56 rounded-full bg-primary-foreground/10 blur-3xl pointer-events-none"
          />
          <motion.div
            animate={{ y: [15, -15, 15], x: [8, -8, 8] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-16 left-10 w-40 h-40 rounded-full bg-primary-foreground/8 blur-3xl pointer-events-none"
          />

          {/* ── Main card ── */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{
              delay: 0.15,
              duration: 0.5,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="relative z-10 flex flex-col items-center gap-6 px-10 py-10"
          >
            {/* Logo + spinning ring */}
            <div className="relative flex items-center justify-center">
              {/* Outer pulsing glow */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.45, 0.2] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-28 h-28 rounded-full bg-primary-foreground/20 blur-2xl"
              />

              {/* Spinning dashed ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                className="absolute w-24 h-24 rounded-full border-2 border-dashed border-primary-foreground/30"
              />

              {/* Spinning solid arc (opposite direction, faster) */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                className="absolute w-20 h-20 rounded-full border-[3px] border-transparent border-t-primary-foreground/70 border-r-primary-foreground/40"
              />

              {/* Centre icon container */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-14 h-14 rounded-2xl bg-primary-foreground/20 backdrop-blur-md border border-primary-foreground/30 flex items-center justify-center shadow-xl"
              >
                <Headphones size={24} className="text-primary-foreground" />

                {/* Tiny LogOut badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
                  className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive border-2 border-primary-foreground/20 flex items-center justify-center shadow"
                >
                  <LogOut size={9} className="text-destructive-foreground" />
                </motion.div>
              </motion.div>
            </div>

            {/* Brand name */}
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-primary-foreground/60 text-[10px] font-semibold uppercase tracking-[0.25em]"
            >
              EchoVault
            </motion.span>

            {/* Main message */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="text-center"
            >
              <h2 className="text-2xl font-display font-bold text-primary-foreground leading-tight tracking-tight">
                Logging out…
              </h2>
              <p className="text-primary-foreground/55 text-sm mt-1.5">
                See you next time 👋
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div className="w-48 h-1 rounded-full bg-primary-foreground/20 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.8, ease: "easeInOut" }}
                className="h-full rounded-full bg-primary-foreground/80"
              />
            </motion.div>

            {/* Animated waveform dots */}
            <div className="flex items-end gap-1 h-5">
              {[0, 0.12, 0.24, 0.12, 0].map((delay, i) => (
                <motion.div
                  key={i}
                  animate={{ scaleY: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay,
                  }}
                  className="w-1 h-4 rounded-full bg-primary-foreground/50 origin-bottom"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
