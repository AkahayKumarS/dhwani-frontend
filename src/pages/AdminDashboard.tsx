import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Music, Users, BarChart3, Shield, Settings, ChevronRight, TrendingUp, HardDrive, Activity, ArrowLeft } from "lucide-react";

const stats = [
  { label: "Total Songs", value: "12", icon: Music, change: "+3 this week", color: "bg-primary/10 text-primary" },
  { label: "Total Users", value: "1,248", icon: Users, change: "+86 this month", color: "bg-accent/10 text-accent-foreground" },
  { label: "Streams Today", value: "3.4K", icon: TrendingUp, change: "+12%", color: "bg-primary/10 text-primary" },
  { label: "Storage Used", value: "2.4 GB", icon: HardDrive, change: "/ 8 GB", color: "bg-muted text-muted-foreground" },
];

const menuItems = [
  { label: "Song Management", desc: "Add, edit, delete songs", icon: Music, path: "/admin/songs" },
  { label: "User Management", desc: "Control users & roles", icon: Users, path: "/admin/users" },
  { label: "Analytics", desc: "Streams, trends & reports", icon: BarChart3, path: "/admin/analytics" },
  { label: "Content Moderation", desc: "Reports & flagged content", icon: Shield, path: "/admin/moderation" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/settings")} className="p-2 -ml-2 hover:bg-secondary rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-display font-bold">Admin Panel</h1>
            <p className="text-xs text-muted-foreground">Manage your music platform</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {stats.map((s) => (
            <div key={s.label} className="glass-card p-4">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${s.color}`}>
                <s.icon size={18} />
              </div>
              <p className="text-xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-[10px] text-primary mt-1">{s.change}</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="glass-card p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Activity size={16} className="text-primary" />
            <span className="text-sm font-medium">Recent Activity</span>
          </div>
          <div className="space-y-3">
            {[
              { text: "New song 'Retrograde' uploaded", time: "2 min ago" },
              { text: "User @luna_moth joined", time: "15 min ago" },
              { text: "Playlist 'Late Night Vibes' trending", time: "1 hr ago" },
              { text: "3 songs flagged for review", time: "3 hrs ago" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <p className="text-sm text-foreground">{item.text}</p>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap ml-2">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="glass-card w-full p-4 flex items-center gap-3 hover:bg-secondary/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <item.icon size={20} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
