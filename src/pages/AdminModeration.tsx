import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Flag, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

interface Report {
  id: string;
  type: "song" | "user" | "playlist";
  target: string;
  reason: string;
  reporter: string;
  date: string;
  status: "pending" | "resolved" | "dismissed";
}

const mockReports: Report[] = [
  { id: "r1", type: "song", target: "Shadowplay", reason: "Inappropriate content", reporter: "user_42", date: "2 hrs ago", status: "pending" },
  { id: "r2", type: "user", target: "Deep Current", reason: "Spam behavior", reporter: "luna_moth", date: "5 hrs ago", status: "pending" },
  { id: "r3", type: "song", target: "Electric Pulse", reason: "Copyright violation", reporter: "admin_01", date: "1 day ago", status: "resolved" },
  { id: "r4", type: "playlist", target: "Workout Mix", reason: "Misleading title", reporter: "user_88", date: "2 days ago", status: "dismissed" },
];

const statusStyle: Record<string, string> = {
  pending: "bg-accent text-accent-foreground",
  resolved: "bg-primary/15 text-primary",
  dismissed: "bg-muted text-muted-foreground",
};

export default function AdminModeration() {
  const navigate = useNavigate();
  const [reports, setReports] = useState(mockReports);
  const [filter, setFilter] = useState<"all" | "pending" | "resolved" | "dismissed">("all");

  const filtered = filter === "all" ? reports : reports.filter((r) => r.status === filter);

  const updateStatus = (id: string, status: "resolved" | "dismissed") => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => navigate("/admin")} className="p-2 -ml-2 hover:bg-secondary rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-display font-bold">Content Moderation</h1>
            <p className="text-xs text-muted-foreground">{reports.filter((r) => r.status === "pending").length} pending reviews</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {(["all", "pending", "resolved", "dismissed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Reports */}
        <div className="space-y-2">
          {filtered.map((report) => (
            <div key={report.id} className="glass-card p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-destructive/10 text-destructive mt-0.5">
                  {report.type === "song" ? <Flag size={16} /> : <AlertTriangle size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium">{report.target}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusStyle[report.status]}`}>
                      {report.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{report.reason}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Reported by {report.reporter} · {report.date}</p>
                </div>
              </div>
              {report.status === "pending" && (
                <div className="flex gap-2 mt-3 ml-11">
                  <button
                    onClick={() => updateStatus(report.id, "resolved")}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                  >
                    <CheckCircle size={13} /> Resolve
                  </button>
                  <button
                    onClick={() => updateStatus(report.id, "dismissed")}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium hover:bg-muted transition-colors"
                  >
                    <XCircle size={13} /> Dismiss
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
