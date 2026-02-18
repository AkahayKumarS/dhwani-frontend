import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Shield, ShieldOff, Ban, CheckCircle, MoreVertical, X, UserCog } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "moderator";
  status: "active" | "banned";
  joined: string;
  streams: number;
  avatar: string;
}

const mockUsers: MockUser[] = [
  { id: "u1", name: "Neon Waves", email: "neon@echovault.io", role: "admin", status: "active", joined: "Jan 2024", streams: 12400, avatar: "hsl(185 80% 50%)" },
  { id: "u2", name: "Aurora Skies", email: "aurora@echovault.io", role: "user", status: "active", joined: "Feb 2024", streams: 8900, avatar: "hsl(260 70% 60%)" },
  { id: "u3", name: "The Drift", email: "drift@echovault.io", role: "moderator", status: "active", joined: "Mar 2024", streams: 6200, avatar: "hsl(340 70% 55%)" },
  { id: "u4", name: "Deep Current", email: "deep@echovault.io", role: "user", status: "banned", joined: "Apr 2024", streams: 3100, avatar: "hsl(200 80% 45%)" },
  { id: "u5", name: "Luna Moth", email: "luna@echovault.io", role: "user", status: "active", joined: "May 2024", streams: 5400, avatar: "hsl(280 60% 50%)" },
];

const roleBadge: Record<string, string> = {
  admin: "bg-primary/15 text-primary",
  moderator: "bg-accent text-accent-foreground",
  user: "bg-secondary text-secondary-foreground",
};

export default function AdminUsers() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [users] = useState<MockUser[]>(mockUsers);
  const [actionUser, setActionUser] = useState<MockUser | null>(null);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAction = (action: string, userId: string) => {
    alert(`${action} user ${userId} — connect to your API`);
    setActionUser(null);
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => navigate("/admin")} className="p-2 -ml-2 hover:bg-secondary rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-display font-bold">User Management</h1>
            <p className="text-xs text-muted-foreground">{users.length} total users</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-secondary rounded-xl pl-9 pr-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Stat pills */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
            {users.filter((u) => u.status === "active").length} Active
          </div>
          <div className="bg-destructive/10 text-destructive px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
            {users.filter((u) => u.status === "banned").length} Banned
          </div>
          <div className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
            {users.filter((u) => u.role === "admin").length} Admins
          </div>
        </div>

        {/* Users list */}
        <div className="space-y-2">
          {filtered.map((user) => (
            <div key={user.id} className="glass-card flex items-center gap-3 p-3">
              <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white" style={{ background: user.avatar }}>
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium truncate">{user.name}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${roleBadge[user.role]}`}>
                    {user.role}
                  </span>
                  {user.status === "banned" && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-destructive/15 text-destructive font-medium">banned</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground truncate">{user.email} · {user.streams.toLocaleString()} streams</p>
              </div>
              <button
                onClick={() => setActionUser(user)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground"
              >
                <MoreVertical size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Action Sheet */}
        <AnimatePresence>
          {actionUser && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center"
              onClick={() => setActionUser(null)}
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-card rounded-t-2xl p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: actionUser.avatar }}>
                      {actionUser.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{actionUser.name}</p>
                      <p className="text-xs text-muted-foreground">{actionUser.email}</p>
                    </div>
                  </div>
                  <button onClick={() => setActionUser(null)} className="p-1.5 hover:bg-secondary rounded-lg">
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-1">
                  <button
                    onClick={() => handleAction("make_admin", actionUser.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-sm"
                  >
                    <Shield size={18} className="text-primary" />
                    Make Admin
                  </button>
                  <button
                    onClick={() => handleAction("make_moderator", actionUser.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-sm"
                  >
                    <UserCog size={18} className="text-primary" />
                    Make Moderator
                  </button>
                  <button
                    onClick={() => handleAction("remove_role", actionUser.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-sm"
                  >
                    <ShieldOff size={18} className="text-muted-foreground" />
                    Remove Special Role
                  </button>
                  {actionUser.status === "active" ? (
                    <button
                      onClick={() => handleAction("ban", actionUser.id)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-destructive/10 transition-colors text-sm text-destructive"
                    >
                      <Ban size={18} />
                      Ban User
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAction("unban", actionUser.id)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-sm text-primary"
                    >
                      <CheckCircle size={18} />
                      Unban User
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
