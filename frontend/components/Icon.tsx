const paths = {
  home: "M3 11l9-8 9 8v10H3zM9 21v-7h6v7",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  users: "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21c0-8 14-8 14 0M17 5a3 3 0 0 1 0 6M18 15c3 1 4 3 4 6",
  bed: "M3 19V5M3 15h18v4M7 11h14v4H7z",
  building: "M5 21V3h14v18M9 7h1M14 7h1M9 12h1M14 12h1M10 21v-4h4v4",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  bell: "M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
