import { Home, Library, ListMusic, Upload } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/library", icon: Library, label: "Library" },
  { path: "/playlists", icon: ListMusic, label: "Playlists" },
  { path: "/upload", icon: Upload, label: "Upload" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const hiddenRoutes = ["/now-playing", "/login", "/signup", "/forgot-password"];
  if (hiddenRoutes.includes(location.pathname)) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card-elevated border-t border-border/50 safe-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map(({ path, icon: Icon, label }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 transition-all ${
                active ? "nav-item-active" : "nav-item-inactive"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
