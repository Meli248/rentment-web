// Shared design of the login, signup and forgot password pages.
import Link from "next/link";
import { Icon } from "@/components/Icon";

type Props = { art?: string; title: string; subtitle: string; tab?: "login" | "register"; children: React.ReactNode };

const houses = [[20, 190, 90], [120, 140, 100], [230, 175, 80], [320, 120, 90], [420, 200, 65]];

function Town() {
  return (
    <svg viewBox="0 0 500 320" className="a-town" aria-hidden="true">
      <circle cx="405" cy="55" r="30" fill="#ffd98a" />
      <path d="M0 230L110 80l70 90 80-120 110 150 50-60 80 100v80H0z" fill="#ffffff" opacity=".16" />
      <path d="M232 92l28-42 30 41-18-8-12 12-12-11z" fill="#fff" opacity=".7" />
      {houses.map(([x, y, w], i) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={300 - y} rx="6" fill={i % 2 ? "#eef7fc" : "#bcd8e9"} />
          <path d={`M${x - 8} ${y + 4}L${x + w / 2} ${y - 36}L${x + w + 8} ${y + 4}z`} fill="#1d3d55" />
          {[0, 1].map((c) => [0, 1].map((r) => (
            <rect key={`${c}${r}`} x={x + 14 + c * (w - 44)} y={y + 18 + r * 36} width="16" height="22" rx="3" fill={(i + c + r) % 3 ? "#4f7592" : "#ffc85c"} />
          )))}
        </g>
      ))}
      <rect y="298" width="500" height="6" rx="3" fill="#1d3d55" />
    </svg>
  );
}

export function AuthShell({ title, subtitle, tab, children }: Props) {
  return (
    <main className="a-page">
      <div className="a-shell">
        <section className="a-art">
          <Link href="/login" className="a-brand"><span><Icon name="home" /></span>RentMate</Link>
          <h2>Your next home is closer than you think.</h2>
          <p>Rooms, flats and roommates across Kathmandu.</p>
          <ul><li>Rooms</li><li>Flats</li><li>Roommates</li></ul>
          <Town />
        </section>
        <section className="a-side">
          <div className="a-card">
            {tab && (
              <nav className="a-tabs">
                <Link href="/login" aria-current={tab === "login" ? "page" : undefined}>Sign in</Link>
                <Link href="/register" aria-current={tab === "register" ? "page" : undefined}>Create account</Link>
              </nav>
            )}
            <h1>{title}</h1>
            <p className="a-sub">{subtitle}</p>
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}

