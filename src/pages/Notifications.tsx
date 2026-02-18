import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Bell, Music, Heart, ListMusic } from "lucide-react";

const notificationTypes = [
  { id: "new_music", label: "New Music", description: "When new songs are added to your library", icon: Music },
  { id: "favorites", label: "Favorites", description: "Updates about your favorite songs", icon: Heart },
  { id: "playlists", label: "Playlist Updates", description: "Changes to your playlists", icon: ListMusic },
  { id: "system", label: "System", description: "App updates and announcements", icon: Bell },
];

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    new_music: true,
    favorites: true,
    playlists: false,
    system: true,
  });

  const toggle = (id: string) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)} className="text-muted-foreground">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-2xl font-display font-bold">Notifications</h1>
        </div>

        <div className="space-y-3">
          {notificationTypes.map(({ id, label, description, icon: Icon }) => (
            <div key={id} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Icon size={20} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
              </div>
              <button
                onClick={() => toggle(id)}
                className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
                  enabled[id] ? "bg-primary" : "bg-muted"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-primary-foreground transition-transform ${
                    enabled[id] ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
