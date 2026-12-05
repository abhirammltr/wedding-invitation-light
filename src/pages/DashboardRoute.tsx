import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Eye, HeartHandshake, LogOut, MousePointerClick, Users } from "lucide-react";
import { fetchDashboardStats } from "../data/dashboardService";
import type { DashboardStats } from "../data/dashboardService";

const STORAGE_KEY = "bna_dashboard_auth";

interface StoredAuth {
  username: string;
  password: string;
}

function readStoredAuth(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAuth) : null;
  } catch {
    return null;
  }
}

function MetricTile({ icon, label, value }: { icon: ReactNode; label: string; value: number | string }) {
  return (
    <div className="flex flex-col gap-3 rounded-[22px] border border-line bg-surface p-6 shadow-[0_16px_34px_-26px_rgba(38,45,25,0.4)]">
      <div className="text-moss">{icon}</div>
      <strong className="font-display text-3xl text-moss-deep">{value}</strong>
      <span className="font-mono text-[0.72rem] tracking-[0.1em] text-ink-soft uppercase">{label}</span>
    </div>
  );
}

function LoginForm({ onSuccess }: { onSuccess: (auth: StoredAuth) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await fetchDashboardStats(username, password);
      onSuccess({ username, password });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-[22px] border border-line bg-surface p-8 shadow-[0_24px_60px_-34px_rgba(38,45,25,0.45)]"
      >
        <h1 className="mb-1 text-2xl">Dashboard</h1>
        <p className="mb-6 text-sm text-ink-soft">Sign in to see RSVPs and site metrics.</p>

        <div className="mb-4 flex flex-col gap-2">
          <label htmlFor="dash-username" className="text-[0.85rem] font-semibold text-ink">
            Username
          </label>
          <input
            id="dash-username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="rounded-xl border border-line bg-paper px-4 py-3 font-sans text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss focus-visible:outline-offset-2"
          />
        </div>

        <div className="mb-6 flex flex-col gap-2">
          <label htmlFor="dash-password" className="text-[0.85rem] font-semibold text-ink">
            Password
          </label>
          <input
            id="dash-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="rounded-xl border border-line bg-paper px-4 py-3 font-sans text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss focus-visible:outline-offset-2"
          />
        </div>

        {error && <p className="mb-4 text-sm text-ink-soft">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-moss px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-moss-deep disabled:opacity-70"
        >
          {loading ? "Checking…" : "Log in"}
        </button>
      </form>
    </div>
  );
}

function Dashboard({ auth, onLogout }: { auth: StoredAuth; onLogout: () => void }) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardStats(auth.username, auth.password)
      .then(setStats)
      .catch((err) => setError(err instanceof Error ? err.message : "Something went wrong."));
  }, [auth]);

  if (error) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-ink-soft">{error}</p>
        <button onClick={onLogout} className="font-mono text-sm text-moss underline">
          Back to login
        </button>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-ink-soft">Loading…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1080px] px-6 py-16">
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl">Dashboard</h1>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-moss-tint"
        >
          <LogOut size={16} /> Log out
        </button>
      </div>

      <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        <MetricTile icon={<Eye size={22} />} label="Page views" value={stats.pageViews} />
        <MetricTile icon={<MousePointerClick size={22} />} label="Scrolled to bottom" value={stats.scrolledToBottom} />
        <MetricTile icon={<Users size={22} />} label="RSVPs submitted" value={stats.totalRsvps} />
        <MetricTile icon={<HeartHandshake size={22} />} label="Attending" value={stats.attending} />
      </div>

      <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricTile icon={<Users size={22} />} label="Attending wedding" value={stats.attendingWedding} />
        <MetricTile icon={<Users size={22} />} label="Attending reception" value={stats.attendingReception} />
        <MetricTile icon={<Users size={22} />} label="Declined" value={stats.declined} />
      </div>

      <h2 className="mb-4 text-xl">Responses</h2>
      <div className="overflow-hidden rounded-[22px] border border-line bg-surface">
        {stats.responses.length === 0 ? (
          <p className="p-6 text-sm text-ink-soft">No RSVPs yet.</p>
        ) : (
          <div className="divide-y divide-line">
            {stats.responses.map((r, idx) => (
              <div key={idx} className="flex flex-col gap-1 p-4">
                <div className="flex items-center justify-between">
                  <strong className="text-ink">{r.name}</strong>
                  <span
                    className={
                      r.attending === "yes" ? "font-mono text-xs text-moss" : "font-mono text-xs text-ink-faint"
                    }
                  >
                    {r.attending === "yes" ? "attending" : "declined"}
                  </span>
                </div>
                {r.events && <span className="text-xs text-ink-soft">{r.events}</span>}
                {r.message && <span className="text-sm text-ink-soft italic">"{r.message}"</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function DashboardRoute() {
  const [auth, setAuth] = useState<StoredAuth | null>(() => readStoredAuth());

  const handleLogin = (next: StoredAuth) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setAuth(next);
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAuth(null);
  };

  if (!auth) return <LoginForm onSuccess={handleLogin} />;
  return <Dashboard auth={auth} onLogout={handleLogout} />;
}
