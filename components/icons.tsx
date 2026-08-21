type IconName = "arrow" | "leaf" | "bowl" | "flame" | "heart" | "play";

export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "arrow":
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3c4.5 2 7.5 6 7.5 10.5S16.5 21 12 21 4.5 18 4.5 13.5 7.5 5 12 3Z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21V9" />
        </svg>
      );
    case "bowl":
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 10.5h15a6.75 6.75 0 0 1-6.75 6.75h-1.5A6.75 6.75 0 0 1 4.5 10.5Z"
          />
          <path strokeLinecap="round" d="M8 7.5h8" />
        </svg>
      );
    case "flame":
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3c2 3 5 4.5 5 8.5A5 5 0 0 1 7 11.5C7 8 9 6.5 12 3Z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a4.5 4.5 0 0 0 4.5-4.5c0-2-1.5-3.2-4.5-5.5-3 2.3-4.5 3.5-4.5 5.5A4.5 4.5 0 0 0 12 21Z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
          />
        </svg>
      );
    case "play":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M8.25 6.75v10.5L17.25 12 8.25 6.75Z" />
        </svg>
      );
  }
}
