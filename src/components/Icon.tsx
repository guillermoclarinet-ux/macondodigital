import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "sun"
  | "search"
  | "pin"
  | "map"
  | "book"
  | "drum"
  | "pot"
  | "dance"
  | "food"
  | "film"
  | "palette"
  | "mask"
  | "spiral"
  | "needle"
  | "hands"
  | "sparkles"
  | "users"
  | "arrow-right"
  | "arrow-left"
  | "arrow-up-right"
  | "chevron-right"
  | "chevron-down"
  | "menu"
  | "close"
  | "whatsapp"
  | "mail"
  | "instagram"
  | "facebook"
  | "globe"
  | "phone"
  | "check"
  | "plus"
  | "edit"
  | "trash"
  | "download"
  | "logout"
  | "calendar"
  | "butterfly"
  | "play"
  | "pause"
  | "volume"
  | "clock"
  | "star"
  | "alert"
  | "image"
  | "upload"
  | "external"
  | "heart"
  | "quote"
  | "wave"
  | "grid";

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
  title?: string;
}

const paths: Record<IconName, ReactNode> = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  map: (
    <>
      <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      <path d="M8 7h8M8 11h5" />
    </>
  ),
  drum: (
    <>
      <ellipse cx="12" cy="7" rx="8" ry="3" />
      <path d="M4 7v9c0 1.66 3.58 3 8 3s8-1.34 8-3V7" />
      <path d="m5 14 4-5M10 17l4-7M15 17l4-5" />
    </>
  ),
  pot: (
    <>
      <path d="M5 8h14v7a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6V8Z" />
      <path d="M3 8h18M9 4c0 1-1 1.5-1 2.5M13 3c0 1.2-1 1.7-1 3" />
    </>
  ),
  dance: (
    <>
      <circle cx="15" cy="4.5" r="2" />
      <path d="M13 8 9 12l3 3-2 6M13 8l4 3 3-1M9 12l-4 2M12 15l5 2 1 4" />
    </>
  ),
  food: (
    <>
      <path d="M3 11h18a9 9 0 0 1-18 0Z" />
      <path d="M7 7c0-2 2-2 2-4M12 7c0-2 2-2 2-4M17 7c0-2 2-2 2-4M2 21h20" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" />
      <path d="m10 9 4 3-4 3V9Z" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.7 0 2-1.2 1.2-2.2-.8-1-.3-2.8 1.8-2.8H18a3 3 0 0 0 3-3 9 9 0 0 0-9-10Z" />
      <circle cx="7.5" cy="11.5" r="1" />
      <circle cx="9.5" cy="7" r="1" />
      <circle cx="14.5" cy="6.5" r="1" />
      <circle cx="17" cy="10" r="1" />
    </>
  ),
  mask: (
    <>
      <path d="M4 4c3 1 5 1.5 8 1.5S17 5 20 4c0 7-1 15-8 15S4 11 4 4Z" />
      <path d="M7.5 9c.8-1 2.2-1 3 0M13.5 9c.8-1 2.2-1 3 0M9 14c2 1.5 4 1.5 6 0" />
    </>
  ),
  spiral: (
    <>
      <path d="M12 12a3 3 0 1 0 3 3c0-3-2-5-5-5a6 6 0 1 0 6 6c0-5-3.5-8-8-8a9 9 0 1 0 9 9" />
    </>
  ),
  needle: (
    <>
      <path d="m19 5 1 1c1.5 1.5 1.5 4 0 5.5L9 22H2v-7L13 4c1.5-1.5 4-1.5 5.5 0l.5.5Z" />
      <path d="m6 18 1 1M9 15l1 1M12 12l1 1" />
    </>
  ),
  hands: (
    <>
      <path d="M8 13V5a2 2 0 1 1 4 0v6M12 11V4a2 2 0 1 1 4 0v9" />
      <path d="M16 10a2 2 0 1 1 4 0v5a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.5L3.5 14A2 2 0 0 1 7 12l3 4" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.7 4.6L18 9.5l-4.3 1.9L12 16l-1.7-4.6L6 9.5l4.3-1.9L12 3Z" />
      <path d="M5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15ZM19 3l.6 1.4L21 5l-1.4.6L19 7l-.6-1.4L17 5l1.4-.6L19 3Z" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  "arrow-left": <path d="M19 12H5M11 6l-6 6 6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M7 7h10v10" />,
  "chevron-right": <path d="m9 18 6-6-6-6" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  whatsapp: (
    <>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M8.1 7.6c.3-.1.7 0 .9.4l.8 1.7c.2.4.1.8-.2 1.1l-.6.6c.8 1.5 1.8 2.5 3.3 3.3l.6-.6c.3-.3.7-.4 1.1-.2l1.7.8c.4.2.5.6.4.9-.3 1-1.3 1.8-2.5 1.7-3.7-.3-6.7-3.3-7-7 0-1.2.7-2.2 1.5-2.7Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8Z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
  ),
  check: <path d="m20 6-11 11-5-5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  butterfly: (
    <>
      <path d="M12 7v10" />
      <path d="M12 8C10 3 3 3 3 9c0 5 5 8 9 6M12 8c2-5 9-5 9 1 0 5-5 8-9 6M9 4l1 3M15 4l-1 3" />
    </>
  ),
  play: <path d="M8 5v14l11-7L8 5Z" />,
  pause: <path d="M8 5v14M16 5v14" />,
  volume: (
    <>
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  star: <path d="m12 2 3 6.5 7 .9-5 4.8 1.2 7-6.2-3.4L5.8 21 7 14.2 2 9.4l7-.9L12 2Z" />,
  alert: (
    <>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-5-5L5 21" />
    </>
  ),
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
    </>
  ),
  external: (
    <>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6M10 14 21 3" />
    </>
  ),
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
  quote: (
    <>
      <path d="M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4" />
      <path d="M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4" />
    </>
  ),
  wave: <path d="M2 12c2 0 2-4 4-4s2 4 4 4 2-4 4-4 2 4 4 4 2-4 4-4" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
};

export function Icon({
  name,
  size = 20,
  title,
  strokeWidth = 1.8,
  className,
  ...rest
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name] ?? paths.sparkles}
    </svg>
  );
}
