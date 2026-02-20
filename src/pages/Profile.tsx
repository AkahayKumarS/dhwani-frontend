import {
  ChevronLeft,
  Music,
  Heart,
  ListMusic,
  Edit,
  Bell,
  Lock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ProfileLoader from "@/components/ProfileLoader";

export default function ProfilePage() {
  const navigate = useNavigate();

  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    songs: 0,
    playlists: 0,
    favorites: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);

        const me = await api.me();
        const statsData = await api.libraryStats();

        setUser(me);
        setStats(statsData);
      } catch (error) {
        console.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  if (loading) return <ProfileLoader />;
  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)}>
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-2xl font-display font-bold">Profile</h1>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-8">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt="avatar"
              className="w-20 h-20 rounded-full object-cover mb-3 border"
            />
          ) : (
            <div className="w-20 h-20 rounded-full gradient-hero flex items-center justify-center mb-3">
              <span className="text-2xl font-display font-bold text-primary-foreground">
                {initials}
              </span>
            </div>
          )}

          <h2 className="text-lg font-display font-semibold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Joined {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="glass-card p-4 text-center">
            <Music size={20} className="mx-auto mb-2 text-primary" />
            <p className="text-xl font-display font-bold">{stats.songs}</p>
            <p className="text-xs text-muted-foreground">Songs</p>
          </div>

          <div className="glass-card p-4 text-center">
            <ListMusic size={20} className="mx-auto mb-2 text-primary" />
            <p className="text-xl font-display font-bold">{stats.playlists}</p>
            <p className="text-xs text-muted-foreground">Playlists</p>
          </div>

          <div className="glass-card p-4 text-center">
            <Heart size={20} className="mx-auto mb-2 text-primary" />
            <p className="text-xl font-display font-bold">{stats.favorites}</p>
            <p className="text-xs text-muted-foreground">Favorites</p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <button
            onClick={() => navigate("/edit-profile")}
            className="glass-card w-full p-4 flex items-center gap-3"
          >
            <Edit size={18} />
            Edit Profile
          </button>

          <button
            onClick={() => navigate("/change-password")}
            className="glass-card w-full p-4 flex items-center gap-3"
          >
            <Lock size={18} />
            Change Password
          </button>

          <button
            onClick={() => navigate("/notifications")}
            className="glass-card w-full p-4 flex items-center gap-3"
          >
            <Bell size={18} />
            Notifications
          </button>
        </div>
      </div>
    </div>
  );
}
