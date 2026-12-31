import Link from "next/link";

const icons: Record<string, string> = {
  Home: "M3 11l9-8 9 8v10H3z", Explore: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15 9l-2 4-4 2 2-4z",
  Matches: "M12 20S3 15 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 6-9 11-9 11z", Activity: "M3 12h4l3-8 4 16 3-8h4",
  Profile: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-8 16-8 16 0", "Rent & Bills": "M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6M9 12h6",
  Viewings: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4", Agreements: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
};

export function Sidebar() {
  return (
    <aside className="side-nav">
      <Link href="/" className="brand"><span><Svg d={icons.Home} /></span>RentMate</Link>
      {Object.entries(icons).map(([label, d]) =>
        label === "Home"
          ? <Link key={label} href="/dashboard" className="item active"><Svg d={d} />{label}</Link>
          : <span key={label} className="item" title="Coming soon"><Svg d={d} />{label}</span>
      )}
      <Link href="/login" className="item out"><Svg d="M10 4H4v16h6M9 12h11M16 8l4 4-4 4" />Log out</Link>
    </aside>
  );
}

function Svg({ d }: { d: string }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}
