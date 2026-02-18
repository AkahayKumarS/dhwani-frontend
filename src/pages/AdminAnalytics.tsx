import { useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, Clock, Music, Users } from "lucide-react";

const topSongs = [
  { title: "Midnight Drive", artist: "Neon Waves", streams: "4.2K", trend: "+18%" },
  { title: "Crystal Echoes", artist: "Aurora Skies", streams: "3.8K", trend: "+12%" },
  { title: "Ocean Floor", artist: "Deep Current", streams: "2.9K", trend: "+8%" },
  { title: "Golden Hour", artist: "Aurora Skies", streams: "2.1K", trend: "+5%" },
  { title: "Velvet Sky", artist: "Luna Moth", streams: "1.7K", trend: "-2%" },
];

const weeklyData = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 78 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 100 },
  { day: "Sat", value: 85 },
  { day: "Sun", value: 72 },
];

export default function AdminAnalytics() {
  const navigate = useNavigate();
  const maxVal = Math.max(...weeklyData.map((d) => d.value));

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/admin")} className="p-2 -ml-2 hover:bg-secondary rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-display font-bold">Analytics</h1>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { label: "Total Streams", value: "24.6K", icon: TrendingUp },
            { label: "Avg. Listen Time", value: "3m 42s", icon: Clock },
            { label: "Active Songs", value: "12", icon: Music },
            { label: "Active Users", value: "1.2K", icon: Users },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4">
              <s.icon size={16} className="text-primary mb-2" />
              <p className="text-lg font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Weekly chart */}
        <div className="glass-card p-4 mb-4">
          <p className="text-sm font-medium mb-4">Weekly Streams</p>
          <div className="flex items-end gap-2 h-32">
            {weeklyData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md bg-primary/80 transition-all"
                  style={{ height: `${(d.value / maxVal) * 100}%` }}
                />
                <span className="text-[10px] text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top songs */}
        <div className="glass-card p-4">
          <p className="text-sm font-medium mb-3">Top Songs</p>
          <div className="space-y-3">
            {topSongs.map((song, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-bold text-muted-foreground w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{song.title}</p>
                  <p className="text-xs text-muted-foreground">{song.artist}</p>
                </div>
                <span className="text-xs text-muted-foreground">{song.streams}</span>
                <span className={`text-xs font-medium ${song.trend.startsWith("+") ? "text-primary" : "text-destructive"}`}>
                  {song.trend}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
