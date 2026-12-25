import type { IconName } from "@/lib/nav";

type AnyIconName =
  | IconName
  | "search"
  | "menu"
  | "close"
  | "chevron"
  | "arrow-up"
  | "arrow-right"
  | "external"
  | "sparkle";

const PATHS: Record<AnyIconName, string[]> = {
  book: ["M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z", "M4 20.5A2.5 2.5 0 0 1 6.5 18H20"],
  compass: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M15.5 8.5l-2.2 5-4.8 2 2.2-5z"],
  layers: ["M12 3l9 5-9 5-9-5z", "M3 13l9 5 9-5"],
  grid: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
  sun: ["M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M12 2v2", "M12 20v2", "M4.9 4.9l1.4 1.4", "M17.7 17.7l1.4 1.4", "M2 12h2", "M20 12h2", "M4.9 19.1l1.4-1.4", "M17.7 6.3l1.4-1.4"],
  tray: ["M4 13l2-8h12l2 8v6H4z", "M4 13h5l1 2h4l1-2h5"],
  command: ["M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"],
  folder: ["M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],
  target: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M12 12h.01"],
  board: ["M4 5h16v14H4z", "M9 5v14", "M15 5v14"],
  check: ["M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z", "M8.5 12.2l2.4 2.4 4.8-4.8"],
  books: ["M5 4h3v16H5z", "M10 4h3v16h-3z", "M15 5l3 .8-3 15-3-.8z"],
  note: ["M6 3h9l4 4v14H6z", "M15 3v5h4", "M9 13h7", "M9 17h5"],
  link: ["M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2", "M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"],
  tag: ["M3 12l9-9h7a2 2 0 0 1 2 2v7l-9 9z", "M16.5 7.5h.01"],
  users: ["M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", "M2.5 20a6.5 6.5 0 0 1 13 0", "M16 11a3 3 0 1 0 0-6", "M17.5 14.5a5.5 5.5 0 0 1 4 5.5"],
  network: ["M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "M5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "M19 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "M10.8 7.2L6 16", "M13.2 7.2L18 16"],
  plug: ["M9 3v6", "M15 3v6", "M6 9h12v3a6 6 0 0 1-12 0z", "M12 18v3"],
  terminal: ["M4 5h16v14H4z", "M8 10l2 2-2 2", "M13 14h3"],
  wrench: ["M14.5 6.5a4 4 0 0 0-5.4 5.4L4 17l3 3 5.1-5.1a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"],
  key: ["M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M11.5 11.5L20 3", "M17 6l2 2", "M14.5 8.5l2 2"],
  flow: ["M5 7h5", "M14 7h5", "M12 5v4l-2 2", "M7 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "M17 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "M12 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "M12 13v2"],
  lifebuoy: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", "M5.6 5.6l3.8 3.8", "M14.6 14.6l3.8 3.8", "M18.4 5.6l-3.8 3.8", "M9.4 14.6l-3.8 3.8"],
  sliders: ["M4 7h10", "M18 7h2", "M14 5v4", "M4 12h4", "M12 12h8", "M8 10v4", "M4 17h12", "M20 17h0", "M16 15v4"],
  bell: ["M6 17V11a6 6 0 0 1 12 0v6l2 2H4z", "M10 21a2 2 0 0 0 4 0"],
  search: ["M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z", "M20 20l-4-4"],
  menu: ["M3 6h18", "M3 12h18", "M3 18h18"],
  close: ["M5 5l14 14", "M19 5L5 19"],
  chevron: ["M9 5l7 7-7 7"],
  "arrow-up": ["M12 19V5", "M6 11l6-6 6 6"],
  "arrow-right": ["M4 12h15", "M13 6l6 6-6 6"],
  external: ["M14 4h6v6", "M20 4l-9 9", "M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"],
  sparkle: ["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],
};

export function Icon({
  name,
  size = 16,
  className,
}: {
  name: AnyIconName;
  size?: number;
  className?: string;
}) {
  const paths = PATHS[name] ?? PATHS.book;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
