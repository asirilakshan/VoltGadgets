import React from "react";

/**
 * Lightweight inline icon set — no external dependency, renders crisp at any size.
 * Usage: <Icon name="cart" size={18} />
 */
const paths = {
  bolt: "M13 2 L4 14 H11 L9 22 L20 9 H13 Z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M6 6l12 12M18 6L6 18",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35",
  cart: "M3 3h2l2.4 12.2a2 2 0 002 1.8h8.4a2 2 0 002-1.96L21 8H6M9 21a1 1 0 100-2 1 1 0 000 2zM19 21a1 1 0 100-2 1 1 0 000 2z",
  user: "M20 21v-1a7 7 0 00-14 0v1M13 8a4 4 0 11-8 0 4 4 0 018 0z",
  heart: "M20.8 8.6c0 5.4-8.8 10.4-8.8 10.4S3.2 14 3.2 8.6a4.8 4.8 0 018.8-3.1 4.8 4.8 0 018.8 3.1z",
  star: "M12 2.5l3 6.4 7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7L2 9.7l7-.8z",
  chevronDown: "M6 9l6 6 6-6",
  chevronRight: "M9 6l6 6-6 6",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  box: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8",
  truck: "M3 7h11v8H3zM14 11h4l3 3v1h-7zM6.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  users: "M16 21v-1a4 4 0 00-4-4H6a4 4 0 00-4 4v1M9 12a4 4 0 100-8 4 4 0 000 8zM22 21v-1a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  card: "M2 6h20v13H2zM2 10h20M6 15h4",
  barChart: "M4 20V10M11 20V4M18 20v-7",
  logOut: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  package: "M21 8v8l-9 5-9-5V8l9-5 9 5zM3.3 7.3L12 12l8.7-4.7M12 22V12",
  dollar: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6",
  trendUp: "M3 17l6-6 4 4 8-8M21 7h-6v6",
  filter: "M22 3H2l8 9.5V21l4-2v-6.5z",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  trash: "M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0l-1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L4 6h16z",
  edit: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.1 2.1 0 013 3L12 15l-4 1 1-4z",
  eye: "M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7zM12 15a3 3 0 100-6 3 3 0 000 6z",
  check: "M20 6L9 17l-5-5",
  checkCircle: "M12 22a10 10 0 100-20 10 10 0 000 20zM8.5 12.5l2.5 2.5 5-5",
  alert: "M12 2L1 21h22zM12 9v5M12 17.5h.01",
  refresh: "M21 12a9 9 0 11-3-6.7M21 3v6h-6",
  download: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  phone: "M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z",
  mapPin: "M21 10c0 6-9 13-9 13s-9-7-9-13a9 9 0 0118 0z M12 13a3 3 0 100-6 3 3 0 000 6z",
  shield: "M12 2l8 4v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z",
  headphones: "M3 13a9 9 0 0118 0v5a2 2 0 01-2 2h-2v-7h4M3 18v-5h4v7H5a2 2 0 01-2-2z",
  smartphone: "M7 2h10v20H7zM7 18h10",
  laptop: "M4 5h16v10H4zM2 19h20l-2-4H4z",
  watch: "M12 16a4 4 0 100-8 4 4 0 000 8zM9 2h6l1 4H8zM9 22h6l1-4H8z",
  camera: "M4 8h3l2-3h6l2 3h3v12H4z M12 18a4 4 0 100-8 4 4 0 000 8z",
  gamepad: "M6 11h4m-2-2v4M15 12h.01M18 10h.01M2 9a4 4 0 014-4h12a4 4 0 014 4v5a4 4 0 01-4 4 6 6 0 01-4-2 6 6 0 01-4 2 4 4 0 01-4-4z",
  speaker: "M9 2h6a2 2 0 012 2v16a2 2 0 01-2 2H9a2 2 0 01-2-2V4a2 2 0 012-2z M12 17a4 4 0 100-8 4 4 0 000 8zM12 7.5h.01",
  plug: "M9 2v6M15 2v6M7 8h10v4a5 5 0 01-5 5 5 5 0 01-5-5zM12 17v5",
  facebook: "M14 9h3V5h-3a4 4 0 00-4 4v2H7v4h3v6h4v-6h3l1-4h-4v-2a1 1 0 011-1z",
  twitter: "M22 4.6a8.4 8.4 0 01-2.4.66 4.2 4.2 0 001.85-2.32 8.4 8.4 0 01-2.66 1.02 4.2 4.2 0 00-7.15 3.82A11.9 11.9 0 013 3.9a4.2 4.2 0 001.3 5.6 4.2 4.2 0 01-1.9-.52v.05a4.2 4.2 0 003.36 4.1 4.2 4.2 0 01-1.9.07 4.2 4.2 0 003.92 2.9A8.4 8.4 0 012 17.5a11.9 11.9 0 006.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.55A8.5 8.5 0 0022 4.6z",
  instagram: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.5h.01",
  youtube: "M22 8.3a3 3 0 00-2.1-2.1C18.1 5.7 12 5.7 12 5.7s-6.1 0-7.9.5A3 3 0 002 8.3 31 31 0 001.5 12 31 31 0 002 15.7a3 3 0 002.1 2.1c1.8.5 7.9.5 7.9.5s6.1 0 7.9-.5a3 3 0 002.1-2.1A31 31 0 0022.5 12 31 31 0 0022 8.3zM10 15V9l5.2 3z",
  layers: "M12 2l9 5-9 5-9-5z M3 12l9 5 9-5 M3 17l9 5 9-5",
  zap: "M13 2 L4 14 H11 L9 22 L20 9 H13 Z",
  clock: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2",
  sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  globe: "M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z",
  rotateCw: "M21 12a9 9 0 11-3-6.7M21 3v6h-6",
};

export default function Icon({ name, size = 20, strokeWidth = 2, className = "", filled = false, ...rest }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon ${className}`}
      aria-hidden="true"
      {...rest}
    >
      <path d={d} />
    </svg>
  );
}
